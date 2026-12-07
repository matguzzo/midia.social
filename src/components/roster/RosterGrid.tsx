"use client";

import { useState, useMemo } from "react";
import type { Member } from "@/lib/types";
import MemberCard from "./MemberCard";

export default function RosterGrid({ members }: { members: Member[] }) {
  const [search, setSearch] = useState("");
  const [cohort, setCohort] = useState("");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");

  const cohortYears = useMemo(() => {
    const years = [...new Set(members.map((m) => m.cohort_year))].sort(
      (a, b) => b - a
    );
    return years;
  }, [members]);

  const cities = useMemo(() => {
    const locs = members
      .map((m) => m.current_location)
      .filter((l): l is string => !!l);
    return [...new Set(locs)].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [members]);

  const filtered = useMemo(() => {
    return members.filter((m) => {
      const name = (m.display_name ?? m.full_name).toLowerCase();
      if (search && !name.includes(search.toLowerCase())) return false;
      if (cohort && String(m.cohort_year) !== cohort) return false;
      if (location && m.current_location !== location) return false;
      if (area && !m.current_role?.toLowerCase().includes(area.toLowerCase()))
        return false;
      return true;
    });
  }, [members, search, cohort, location, area]);

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Buscar por nome…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="nokia-input flex-1"
          />
          <select
            value={cohort}
            onChange={(e) => setCohort(e.target.value)}
            className="nokia-input sm:!w-56 sm:flex-none"
          >
            <option value="">Todas as turmas</option>
            {cohortYears.map((y) => (
              <option key={y} value={String(y)}>
                Turma {y}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="nokia-input flex-1"
          >
            <option value="">Todas as cidades</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Filtrar por área…"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="nokia-input flex-1"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-nokia-text-muted text-center py-16">
          Nenhum membro encontrado.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}

      <p className="text-nokia-text-muted text-xs text-center mt-6 opacity-60">
        {filtered.length} membro{filtered.length !== 1 ? "s" : ""}
        {filtered.length !== members.length &&
          ` de ${members.length} total`}
      </p>
    </div>
  );
}
