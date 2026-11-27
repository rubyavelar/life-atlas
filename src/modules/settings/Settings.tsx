import { useRef, useState } from 'react';
import { LuDownload, LuMoon, LuRotateCcw, LuShieldCheck, LuSun, LuUpload, LuUser } from 'react-icons/lu';
import { useStore } from '../../store/AppStore';
import { downloadText } from '../../lib/trip';
import { Badge, Button, Callout, Card, Modal, PageHeader } from '../../components/ui';

export function Settings() {
  const store = useStore();
  const { data, setPreferences, notify } = store;
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirm, setConfirm] = useState<'demo' | 'personal' | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const onImport = async (file: File) => {
    try { store.importBackup(await file.text()); setImportError(null); notify('Backup imported.'); }
    catch (e) { setImportError(e instanceof Error ? e.message : 'Import failed.'); }
  };

  return (
    <div className="la-stack-lg">
      <PageHeader eyebrow="Settings" title="Settings & data" description="Appearance, workspaces, backups and privacy." />
      {store.error && <Callout intent="danger" title="Storage problem">{store.error} You can restore the demo or import a backup below.</Callout>}

      <div className="la-grid">
        <Card className="la-col-6" title="Appearance">
          <div className="la-row">
            <Button intent={data.preferences.theme === 'light' ? 'primary' : 'none'} icon={<LuSun />} onClick={() => setPreferences((p) => ({ ...p, theme: 'light' }))}>Light</Button>
            <Button intent={data.preferences.theme === 'dark' ? 'primary' : 'none'} icon={<LuMoon />} onClick={() => setPreferences((p) => ({ ...p, theme: 'dark' }))}>Dark</Button>
          </div>
          <p className="la-xs la-muted" style={{ marginTop: 10 }}>Animations follow your system “reduce motion” setting automatically.</p>
        </Card>

        <Card className="la-col-6" title="Workspace" icon={<LuUser />}>
          <p className="la-small">Current: {data.workspace === 'demo' ? <Badge intent="warning">Demo (fictional data)</Badge> : <Badge intent="success">Personal</Badge>}</p>
          <p className="la-xs la-muted" style={{ margin: '8px 0 12px' }}>The personal workspace starts empty and lives only in this browser. Nothing is uploaded anywhere.</p>
          <div className="la-row">
            <Button onClick={() => setConfirm('personal')}>Start personal workspace</Button>
            <Button icon={<LuRotateCcw />} onClick={() => setConfirm('demo')}>Restore demo</Button>
          </div>
        </Card>

        <Card className="la-col-6" title="Backup">
          <p className="la-small la-muted">Export everything to a JSON file you control, or import a previous backup.</p>
          <div className="la-row" style={{ marginTop: 12 }}>
            <Button icon={<LuDownload />} onClick={() => { downloadText(`life-atlas-backup-${new Date().toISOString().slice(0, 10)}.json`, store.exportBackup(), 'application/json'); notify('Backup downloaded.'); }}>Export backup</Button>
            <Button icon={<LuUpload />} onClick={() => fileRef.current?.click()}>Import backup</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onImport(f); e.target.value = ''; }} />
          </div>
          {importError && <div style={{ marginTop: 12 }}><Callout intent="danger">{importError}</Callout></div>}
        </Card>

        <Card className="la-col-6" title="Privacy" icon={<LuShieldCheck />}>
          <ul className="la-small">
            <li>Data is saved in this browser’s local storage{store.persistent ? '' : ' — currently unavailable, so changes are lost on reload'}.</li>
            <li>No accounts, analytics or trackers.</li>
            <li>Photos load from Wikimedia Commons; the map has no external tiles.</li>
            <li>Do not put passwords or bank data in notes — backups are plain JSON.</li>
          </ul>
        </Card>
      </div>

      <Modal open={confirm !== null} title={confirm === 'demo' ? 'Restore demo data?' : 'Start a personal workspace?'} onClose={() => setConfirm(null)}
        footer={<><Button minimal onClick={() => setConfirm(null)}>Cancel</Button><Button intent="danger" onClick={() => { if (confirm === 'demo') store.resetDemo(); else store.startPersonal(); notify(confirm === 'demo' ? 'Demo restored.' : 'Personal workspace ready.'); setConfirm(null); }}>Replace current data</Button></>}>
        <p>This replaces everything currently saved in this browser. Export a backup first if you want to keep it.</p>
      </Modal>
    </div>
  );
}
