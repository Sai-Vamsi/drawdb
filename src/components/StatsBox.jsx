import { useMemo, useState } from "react";
import { useDiagram, useAreas, useNotes } from "../hooks";
import { computeMaxDepth } from "../utils/computeMaxDepth";

export default function StatsBox() {
  const [collapsed, setCollapsed] = useState(false);
  const { tables, relationships } = useDiagram();
  const { areas } = useAreas();
  const { notes } = useNotes();

  const stats = useMemo(() => {
    const totalFields = tables.reduce((sum, t) => sum + t.fields.length, 0);
    const maxDepth = computeMaxDepth(tables, relationships);
    return {
      tableCount: tables.length,
      relationshipCount: relationships.length,
      fieldCount: totalFields,
      areaCount: areas.length,
      noteCount: notes.length,
      maxDepth,
    };
  }, [tables, relationships, areas, notes]);

  return (
    <div className="fixed left-4 bottom-4 z-50 select-none">
      <div className="popover-theme rounded-lg shadow-lg overflow-hidden text-sm min-w-[180px]">
        <button
          className="w-full flex items-center justify-between px-3 py-2 font-semibold hover-2"
          onClick={() => setCollapsed((prev) => !prev)}
        >
          <span className="flex items-center gap-1.5">
            <i className="bi bi-bar-chart-fill" />
            Stats
          </span>
          <i
            className={`bi bi-chevron-${collapsed ? "up" : "down"} text-xs`}
          />
        </button>
        {!collapsed && (
          <div className="px-3 pb-2.5 pt-0.5 space-y-1">
            <StatRow label="Tables" value={stats.tableCount} />
            <StatRow label="Fields" value={stats.fieldCount} />
            <StatRow label="Relationships" value={stats.relationshipCount} />
            <StatRow label="Subject Areas" value={stats.areaCount} />
            <StatRow label="Notes" value={stats.noteCount} />
            <StatRow label="Max Depth" value={stats.maxDepth} />
          </div>
        )}
      </div>
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="opacity-70">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
