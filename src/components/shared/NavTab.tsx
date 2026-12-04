"use client";

import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export interface NavTab {
  id: string;
  label: string;
  href?: string;
  hasDropdown?: boolean;
  dropdownOptions?: { value: string; label: string }[];
  onDropdownChange?: (value: string) => void;
  selectedDropdown?: string;
}

interface NavTabProps {
  tabs: NavTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function NavTab({ tabs, activeTab, onTabChange }: NavTabProps) {
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeTabData = tabs.find((t) => t.id === activeTab);

  function handleTabClick(tab: NavTab) {
    if (tab.hasDropdown) {
      setDropdownOpen((v) => !v);
      onTabChange(tab.id);
    } else if (tab.href) {
      router.push(tab.href);
    } else {
      setDropdownOpen(false);
      onTabChange(tab.id);
    }
  }

  return (
    <div className="mb-6">
      {/* Tab bar — horizontal scrollable */}
      <div
        className="flex gap-2 overflow-x-auto pb-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab)}
              className={`flex-shrink-0 px-4 py-2 font-medium border-4 whitespace-nowrap ${
                isActive
                  ? "bg-nokia-raised border-nokia-primary text-nokia-primary"
                  : "bg-nokia-surface border-nokia-border text-nokia-text-secondary hover:border-nokia-border-strong hover:text-nokia-text"
              }`}
              style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Dropdown — only shown when a dropdown tab is active */}
      {activeTabData?.hasDropdown && dropdownOpen && (
        <div
          ref={dropdownRef}
          className="mt-3 bg-nokia-surface border-4 border-nokia-border p-4"
        >
          {activeTabData.id === "cidade" && (
            <div className="flex flex-col gap-2">
              {activeTabData.dropdownOptions?.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    activeTabData.onDropdownChange?.(opt.value);
                    setDropdownOpen(false);
                  }}
                  className={`text-left px-4 py-2 border-4 ${
                    activeTabData.selectedDropdown === opt.value
                      ? "border-nokia-primary bg-nokia-raised text-nokia-primary"
                      : "border-nokia-border text-nokia-text-secondary hover:border-nokia-border-strong hover:text-nokia-text"
                  }`}
                  style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
          {activeTabData.id === "turma" && (
            <div className="flex flex-col gap-2">
              {activeTabData.dropdownOptions?.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    activeTabData.onDropdownChange?.(opt.value);
                    setDropdownOpen(false);
                  }}
                  className={`text-left px-4 py-2 border-4 ${
                    activeTabData.selectedDropdown === opt.value
                      ? "border-nokia-primary bg-nokia-raised text-nokia-primary"
                      : "border-nokia-border text-nokia-text-secondary hover:border-nokia-border-strong hover:text-nokia-text"
                  }`}
                  style={{ fontFamily: "'VT323', monospace", fontSize: "18px" }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
