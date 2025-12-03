'use client';

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw } from 'lucide-react';

interface LeanInterpreterProps {
    initialCode?: string;
}

export default function LeanInterpreter({ initialCode = '' }: LeanInterpreterProps) {
    const [code, setCode] = useState(initialCode);
    const [output, setOutput] = useState<string>('');
    const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');

    const handleRun = async () => {
        setStatus('running');
        setOutput('Compiling...');

        // Simulate network delay
        setTimeout(() => {
            // Mock compilation logic
            if (code.includes('sorry')) {
                setStatus('error');
                setOutput('Error: "sorry" is not a proof!');
            } else if (code.trim() === '') {
                setStatus('idle');
                setOutput('');
            } else {
                setStatus('success');
                setOutput('Build successful!\n\nNo errors found.');
            }
        }, 1000);
    };

    const handleReset = () => {
        setCode(initialCode);
        setOutput('');
        setStatus('idle');
    };

    return (
        <div className="flex flex-col h-full border border-border rounded-lg overflow-hidden bg-[#1e1e1e]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-border shrink-0">
                <span className="text-sm font-medium text-gray-300">Lean 4 Interpreter (Mock)</span>
                <div className="flex gap-2">
                    <button
                        onClick={handleReset}
                        className="flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-300 hover:bg-[#333] rounded transition-colors"
                    >
                        <RotateCcw className="w-3 h-3" />
                        Reset
                    </button>
                    <button
                        onClick={handleRun}
                        disabled={status === 'running'}
                        className="flex items-center gap-1 px-3 py-1 text-xs font-medium bg-green-600 text-white hover:bg-green-700 rounded transition-colors disabled:opacity-50"
                    >
                        <Play className="w-3 h-3" />
                        Run
                    </button>
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex-1 border-b border-border min-h-[200px] relative">
                    <Editor
                        height="100%"
                        defaultLanguage="cpp"
                        theme="vs-dark"
                        value={code}
                        onChange={(value) => setCode(value || '')}
                        loading={<div className="text-gray-400 p-4">Loading Editor...</div>}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            padding: { top: 16, bottom: 16 },
                        }}
                    />
                </div>

                <div className="h-1/3 bg-[#1e1e1e] flex flex-col border-t border-border">
                    <div className="flex border-b border-border">
                        <div className="px-4 py-1 text-xs font-medium text-gray-300 bg-[#252526] border-r border-border">Lean Infoview</div>
                        <div className="px-4 py-1 text-xs font-medium text-gray-500 hover:text-gray-300 cursor-pointer">Messages</div>
                    </div>
                    <div className="p-4 font-mono text-sm overflow-y-auto flex-1">
                        {status === 'running' && <div className="text-yellow-500 animate-pulse">Running...</div>}
                        {status === 'success' && (
                            <div>
                                <div className="text-green-400 mb-2">Goals accomplished! 🎉</div>
                                <div className="text-gray-400">No goals remaining.</div>
                            </div>
                        )}
                        {status === 'error' && <div className="text-red-400 whitespace-pre-wrap">{output}</div>}
                        {status === 'idle' && (
                            <div className="text-gray-400">
                                <div className="mb-2">1 goal</div>
                                <div className="pl-2 border-l-2 border-blue-500">
                                    p q : Prop<br />
                                    h : p ∧ q<br />
                                    ⊢ p
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
