import { Node, Edge } from '@xyflow/react';

export const initialNodes: Node[] = [
    {
        id: 'logic-sets',
        type: 'input',
        data: { label: 'Logic & Sets', slug: 'logic-sets' },
        position: { x: 250, y: 0 },
        style: { background: '#1f2937', color: '#fff', border: '1px solid #3b82f6', borderRadius: '8px', padding: '10px', cursor: 'pointer' },
    },
    {
        id: 'natural-numbers',
        data: { label: 'Natural Numbers', slug: 'natural-numbers' },
        position: { x: 100, y: 100 },
        style: { background: '#1f2937', color: '#fff', border: '1px solid #333', borderRadius: '8px', padding: '10px', cursor: 'pointer' },
    },
    {
        id: 'functions',
        data: { label: 'Functions', slug: 'functions' },
        position: { x: 400, y: 100 },
        style: { background: '#1f2937', color: '#fff', border: '1px solid #333', borderRadius: '8px', padding: '10px', cursor: 'pointer' },
    },
    {
        id: 'groups',
        data: { label: 'Groups', slug: 'groups' },
        position: { x: 250, y: 200 },
        style: { background: '#1f2937', color: '#fff', border: '1px solid #333', borderRadius: '8px', padding: '10px', cursor: 'pointer' },
    },
];

export const initialEdges: Edge[] = [
    { id: 'e1-2', source: 'logic-sets', target: 'natural-numbers', animated: true, style: { stroke: '#3b82f6' } },
    { id: 'e1-3', source: 'logic-sets', target: 'functions', animated: true, style: { stroke: '#3b82f6' } },
    { id: 'e2-4', source: 'natural-numbers', target: 'groups', style: { stroke: '#555' } },
    { id: 'e3-4', source: 'functions', target: 'groups', style: { stroke: '#555' } },
];
