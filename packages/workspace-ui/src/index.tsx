import type { ReactElement } from "react";

export interface OperationsWorkspaceProps {
  organizationName: string;
  warehouseName?: string;
  apiBaseUrl: string;
  roleLabel?: string;
}

export function OperationsWorkspace({
  organizationName,
  warehouseName = "Gudang Utama",
  apiBaseUrl,
  roleLabel = "Pengelola",
}: OperationsWorkspaceProps): ReactElement {
  return (
    <section data-tampiloka-module="operations-workspace">
      <h2>
        {organizationName} — Operations & Stok ({warehouseName})
      </h2>
      <p>
        Peran: {roleLabel} · API: <code>{apiBaseUrl}</code>
      </p>
    </section>
  );
}
