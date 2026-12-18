/**
 * Security › Activity (M9.9, ported M11.10): what agents reached for.
 *
 * This is a lint, not a sandbox. Everything is matched against recorded command *text*, so an
 * obfuscated command will not match and a comment mentioning `.env` will. It over-reports on
 * purpose: a host listed here was named by an agent, which is not the same as bytes having left.
 */
import type { SecurityReport } from "@swarm/core/security";
import { routes } from "../../api/endpoints";
import { useResource } from "../../api/useResource";
import { type MiniColumn, MiniTable } from "../../components/MiniTable";
import { Columns, Panel, Stack } from "../../components/Panel";
import { Badge, Empty, Failed, Loading, Stat, StatRow } from "../../components/ui";
import { useUiStore } from "../../state/ui";

/** A rule's reason spells commands in backticks; show those as code, the rest as text. */
function Ticks({ text }: { text: string }) {
  // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed string
  return <>{text.split("`").map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}</>;
}

const HOST_COLUMNS: MiniColumn<SecurityReport["egress"][number]>[] = [
  {
    key: "host",
    label: "host",
    weight: 60,
    cls: "path",
    cell: (h) => <b>{h.host}</b>,
  },
  { key: "times", label: "times", weight: 20, num: true, cell: (h) => h.hits },
  {
    key: "sessions",
    label: "sessions",
    weight: 20,
    num: true,
    cell: (h) => h.sessions,
  },
];

function wouldColumns(
  modes: SecurityReport["modes"],
): MiniColumn<SecurityReport["rules"][number]>[] {
  return [
    { key: "rule", label: "rule", weight: 20, cell: (w) => <code>{w.rule}</code> },
    {
      key: "mode",
      label: "mode",
      weight: 12,
      cell: (w) => {
        const mode = modes?.[w.rule] ?? "off";
        return (
          <Badge tone={mode === "deny" ? "bad" : mode === "ask" ? "warn" : "plain"}>{mode}</Badge>
        );
      },
    },
    {
      key: "hits",
      label: "would hit",
      weight: 10,
      num: true,
      cell: (w) => w.hits || <span className="dim">0</span>,
    },
    {
      key: "sessions",
      label: "sessions",
      weight: 10,
      num: true,
      cell: (w) => w.sessions || <span className="dim">0</span>,
    },
    {
      key: "example",
      label: "for example",
      weight: 48,
      title: (w) => w.examples.join("\n"),
      cell: (w) =>
        w.examples[0] ? <Ticks text={w.examples[0]} /> : <span className="dim">nothing yet</span>,
    },
  ];
}

export function Activity() {
  const project = useUiStore((s) => s.project);
  const { data, error, reload } = useResource<SecurityReport>(routes.security(project));

  if (error && !data) return <Failed error={error} onRetry={reload} />;
  if (!data) return <Loading />;

  const t = data.totals;
  if (!t.scanned) {
    return (
      <Empty>No commands recorded{project ? " in this project" : ""} in the last 14 days.</Empty>
    );
  }

  const remote = data.egress.filter((h) => !h.local);
  const ecosystems = new Set(data.installs.map((i) => i.ecosystem)).size;

  return (
    <>
      <StatRow>
        <Stat
          label="Hosts reached"
          value={t.remoteHosts}
          detail={`${data.egress.length - t.remoteHosts} more were local`}
        />
        <Stat
          label="Packages installed"
          value={t.installs}
          detail={`${ecosystems} ecosystem${ecosystems === 1 ? "" : "s"}`}
        />
        <Stat
          label="Credential files opened"
          value={t.secrets}
          detail={t.secrets ? "by name — contents are never read" : "none"}
          tone={t.secrets ? "hot" : undefined}
        />
        <Stat label="Commands scanned" value={t.scanned.toLocaleString()} detail="last 14 days" />
      </StatRow>

      <Stack>
        <Columns>
          <Panel title="Hosts reached" hint="named in a command or a fetch">
            {remote.length > 0 ? (
              <MiniTable
                id="security-hosts"
                rows={remote.slice(0, 14)}
                rowKey={(h) => h.host}
                columns={HOST_COLUMNS}
              />
            ) : (
              <div className="dim">Nothing but localhost.</div>
            )}
            <p className="dim note">
              A host here means an agent <em>named</em> it. Whether bytes left is not something
              Swarm can see without running the command, so it over-reports rather than
              under-reports.
            </p>
          </Panel>

          <Stack>
            <Panel title="Credential files" hint="opened by name">
              {data.secrets.length > 0 ? (
                <>
                  <ul className="plainlist">
                    {data.secrets.map((s) => (
                      <li key={s.what}>
                        <Badge tone="warn">{s.what}</Badge>
                        <b>{s.hits}×</b>
                        <span className="dim">
                          {s.sessions} session{s.sessions === 1 ? "" : "s"}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="dim note">
                    Swarm reads the <em>path</em>, never the contents — this says something opened
                    the file and nothing about what was in it.
                  </p>
                </>
              ) : (
                <div className="dim">No credential file was opened by name.</div>
              )}
            </Panel>

            <Panel title="Packages installed" hint="what the machine will run later">
              {data.installs.length > 0 ? (
                <ul className="plainlist">
                  {data.installs.slice(0, 12).map((i) => (
                    <li key={`${i.ecosystem}:${i.pkg}`}>
                      <Badge>{i.ecosystem}</Badge>
                      <b>{i.pkg}</b>
                      <span className="dim">{i.hits}×</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="dim">Nothing was installed.</div>
              )}
            </Panel>
          </Stack>
        </Columns>

        <Panel
          title="What the new rules would catch"
          hint="counted whatever their mode, so a rule you turned off still shows what it would catch"
        >
          <MiniTable
            id="security-would"
            rowPx={34}
            rows={data.rules}
            rowKey={(w) => w.rule}
            columns={wouldColumns(data.modes)}
          />
          <p className="dim note">
            Turn one on in <code>.swarm.toml</code> or <code>~/.swarm/config.toml</code> under{" "}
            <code>[rules]</code> — <code>ask</code> to be asked, <code>deny</code> to refuse. A rule
            that would have fired on work you wanted is one to leave off, or to narrow with{" "}
            <code>[[rules.custom]]</code>.
          </p>
        </Panel>
      </Stack>

      <p className="dim note">
        <b>This is a lint, not a sandbox.</b> Everything here is matched against the recorded
        command text, so an obfuscated command will not match and a comment mentioning{" "}
        <code>.env</code> will. It is here to tell you what your fleet does, so you can decide what
        to write an <code>ask</code> rule about.
      </p>
    </>
  );
}
