import React from 'react';
import { set, unset } from 'sanity';

const PRESET_COLORS = [
  { label: 'Dark Charcoal', hex: '#1C1C1C' },
  { label: 'Pure White', hex: '#FFFFFF' },
  { label: 'Innova Gold', hex: '#E09F3E' },
  { label: 'Warm Bronze', hex: '#C48E28' },
  { label: 'Deep Amber', hex: '#B8850F' },
  { label: 'Slate Gray', hex: '#4B5563' },
  { label: 'Midnight Navy', hex: '#0F172A' },
  { label: 'Soft Cream', hex: '#FAF8F5' },
  { label: 'Forest Green', hex: '#153B2E' },
  { label: 'Crimson', hex: '#DC2626' },
];

export default function ColorPaletteInput(props) {
  const { value = '', onChange } = props;

  const handleSelect = (hex) => {
    onChange(set(hex));
  };

  const handleReset = () => {
    onChange(unset());
  };

  const pickerValue = /^#[0-9A-Fa-f]{6}$/.test(value) ? value : '#1C1C1C';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Preset Swatch Palette Board */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        {PRESET_COLORS.map((c) => {
          const isSelected = value?.toLowerCase() === c.hex.toLowerCase();
          return (
            <button
              key={c.hex}
              type="button"
              title={`${c.label} (${c.hex})`}
              onClick={() => handleSelect(c.hex)}
              style={{
                width: 26,
                height: 26,
                borderRadius: 6,
                backgroundColor: c.hex,
                border: isSelected ? '2px solid #E09F3E' : '1px solid rgba(128,128,128,0.35)',
                boxShadow: isSelected ? '0 0 0 2px rgba(224,159,62,0.35)' : 'none',
                cursor: 'pointer',
                padding: 0,
              }}
            />
          );
        })}

        {/* Custom Color Wheel / Palette Picker */}
        <label
          title="Pick any custom color"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 10px',
            borderRadius: 6,
            border: '1px solid rgba(128,128,128,0.35)',
            cursor: 'pointer',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <input
            type="color"
            value={pickerValue}
            onChange={(e) => handleSelect(e.target.value.toUpperCase())}
            style={{
              width: 20,
              height: 20,
              border: 'none',
              padding: 0,
              background: 'transparent',
              cursor: 'pointer',
            }}
          />
          <span>{value ? value.toUpperCase() : 'Default'}</span>
        </label>

        {value && (
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: '5px 10px',
              borderRadius: 6,
              border: '1px solid rgba(128,128,128,0.35)',
              background: 'transparent',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
