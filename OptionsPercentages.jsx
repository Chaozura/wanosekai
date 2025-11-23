import React, { useState } from 'react';

function distributePercentages(options, changedIdx, newValue) {
    let total = 100;
    let others = options.length - 1;
    let remaining = total - newValue;
    let newOptions = options.map((opt, idx) => {
        if (idx === changedIdx) return { ...opt, percentage: newValue };
        return { ...opt, percentage: Math.round(remaining / others) };
    });
    // Ajustement pour éviter les arrondis qui dépassent 100
    let sum = newOptions.reduce((acc, o) => acc + o.percentage, 0);
    if (sum !== 100) {
        newOptions[0].percentage += 100 - sum;
    }
    return newOptions;
}

export default function OptionsPercentages() {
    const [options, setOptions] = useState([
        { label: "Option 1", percentage: 50 },
        { label: "Option 2", percentage: 50 }
    ]);

    const handleChange = (idx, value) => {
        let val = Math.max(0, Math.min(100, Number(value)));
        setOptions(distributePercentages(options, idx, val));
    };

    const addOption = () => {
        let newOptions = [...options, { label: `Option ${options.length + 1}`, percentage: 0 }];
        // Redistribuer les pourcentages
        newOptions = distributePercentages(newOptions, newOptions.length - 1, 0);
        setOptions(newOptions);
    };

    return (
        <div>
            {options.map((opt, idx) => (
                <div key={idx} style={{ marginBottom: 8 }}>
                    <span>{opt.label} : </span>
                    <input
                        type="number"
                        value={opt.percentage}
                        min={0}
                        max={100}
                        onChange={e => handleChange(idx, e.target.value)}
                        style={{ width: 50 }}
                    />
                    <span> %</span>
                </div>
            ))}
            <button onClick={addOption}>Ajouter une option</button>
        </div>
    );
}
