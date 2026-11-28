"use client";

import { Trash2, Plus } from "lucide-react";
import { adminInput } from "./admin-ui";

export interface VariantOption {
  id: string;
  label: string;
  stock: number;
  hex?: string;
}
export interface Variant {
  label: string;
  options: VariantOption[];
}

function isColour(label: string) {
  return /colou?r/i.test(label);
}

function newOpt(colour: boolean): VariantOption {
  return { id: "", label: "", stock: 0, hex: colour ? "#aaaaaa" : undefined };
}

interface Props {
  variants: Variant[];
  onChange: (v: Variant[]) => void;
}

export function VariantsEditor({ variants, onChange }: Props) {
  function updateVariant(vi: number, patch: Partial<Variant>) {
    const next = variants.map((v, i) => i === vi ? { ...v, ...patch } : v);
    onChange(next);
  }
  function removeVariant(vi: number) {
    onChange(variants.filter((_, i) => i !== vi));
  }
  function addVariant() {
    onChange([...variants, { label: "", options: [] }]);
  }

  function updateOption(vi: number, oi: number, patch: Partial<VariantOption>) {
    const next = variants.map((v, i) => {
      if (i !== vi) return v;
      return {
        ...v,
        options: v.options.map((o, j) => j === oi ? { ...o, ...patch } : o),
      };
    });
    onChange(next);
  }
  function removeOption(vi: number, oi: number) {
    const next = variants.map((v, i) =>
      i !== vi ? v : { ...v, options: v.options.filter((_, j) => j !== oi) }
    );
    onChange(next);
  }
  function addOption(vi: number) {
    const colour = isColour(variants[vi].label);
    const next = variants.map((v, i) =>
      i !== vi ? v : { ...v, options: [...v.options, newOpt(colour)] }
    );
    onChange(next);
  }

  return (
    <div className="space-y-5">
      {variants.map((v, vi) => {
        const colour = isColour(v.label);
        return (
          <div key={vi} className="rounded-2xl border border-[#D1E4F5] overflow-hidden">

            {/* ── Group header ─────────────────────────────────────── */}
            <div className="flex items-center gap-3 px-4 py-3 bg-[#F7F9FC] border-b border-[#D1E4F5]">
              <div className="flex-1">
                <select
                  className={adminInput + " w-full"}
                  value={colour ? "colour" : (v.label ? "size" : "")}
                  onChange={(e) => {
                    const val = e.target.value;
                    const label = val === "colour" ? "Colour" : val === "size" ? "Size" : val === "material" ? "Material" : val === "custom" ? "" : "";
                    // If switching to colour, convert existing options to include hex
                    const newOpts = variants[vi].options.map((o) =>
                      val === "colour" ? { ...o, hex: o.hex ?? "#aaaaaa" } : { ...o, hex: undefined }
                    );
                    updateVariant(vi, { label, options: newOpts });
                  }}
                >
                  <option value="">— Select type —</option>
                  <option value="colour">Colour</option>
                  <option value="size">Size</option>
                  <option value="material">Material</option>
                  <option value="custom">Custom…</option>
                </select>
              </div>
              {/* Show text input for custom label */}
              {!["Colour","Size","Material",""].includes(v.label) && (
                <input
                  className={adminInput + " flex-1"}
                  placeholder="Variant name"
                  value={v.label}
                  onChange={(e) => updateVariant(vi, { label: e.target.value })}
                />
              )}
              <button type="button" onClick={() => removeVariant(vi)}
                className="p-2 text-red-500 hover:bg-red-100 rounded-lg shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* ── Options ──────────────────────────────────────────── */}
            <div className="p-4 space-y-3 bg-white">
              {v.options.map((opt, oi) => (
                <div key={oi} className="flex items-center gap-3">

                  {/* Colour swatch picker */}
                  {colour && (
                    <div className="shrink-0 flex flex-col items-center gap-1">
                      <div
                        className="w-9 h-9 rounded-full border-2 border-[#D1E4F5] overflow-hidden cursor-pointer relative"
                        style={{ backgroundColor: opt.hex ?? "#aaaaaa" }}
                      >
                        <input
                          type="color"
                          value={opt.hex ?? "#aaaaaa"}
                          onChange={(e) => updateOption(vi, oi, { hex: e.target.value })}
                          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                          title="Pick colour"
                        />
                      </div>
                      <span className="text-[9px] font-mono text-[#94a3b8]">{opt.hex ?? "#aaaaaa"}</span>
                    </div>
                  )}

                  {/* Label */}
                  <input
                    className={adminInput + " flex-1"}
                    placeholder={colour ? "Name (e.g. Ocean Blue)" : "Option (e.g. Large)"}
                    value={opt.label}
                    onChange={(e) => updateOption(vi, oi, {
                      label: e.target.value,
                      id: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                    })}
                  />

                  {/* Stock */}
                  <input
                    type="number"
                    min={0}
                    className={adminInput + " w-20 shrink-0"}
                    placeholder="Stock"
                    value={opt.stock === 0 && opt.label === "" ? "" : opt.stock}
                    onChange={(e) => updateOption(vi, oi, { stock: parseInt(e.target.value) || 0 })}
                  />

                  {/* Remove */}
                  <button type="button" onClick={() => removeOption(vi, oi)}
                    className="p-2 text-red-400 hover:bg-red-50 rounded-lg shrink-0">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              {/* Add option */}
              <button
                type="button"
                onClick={() => addOption(vi)}
                className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#0878D1] hover:text-[#082C63] transition-colors"
              >
                <Plus className="w-4 h-4" />
                {colour ? "Add Colour" : "Add Option"}
              </button>
            </div>
          </div>
        );
      })}

      {/* Add variant group */}
      <button
        type="button"
        onClick={addVariant}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-[#D1E4F5] rounded-2xl text-sm font-semibold text-[#0878D1] hover:border-[#0878D1] hover:bg-[#EAF4FC] transition-colors"
      >
        <Plus className="w-4 h-4" /> Add Variant Group
      </button>
    </div>
  );
}
