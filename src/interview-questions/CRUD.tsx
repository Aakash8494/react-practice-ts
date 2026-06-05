import { useState, type ChangeEvent } from 'react';

// 1. Define the shape of your data
interface Question {
    id: number;
    text: string;
}

export default function CRUD() {
    // 2. Use the interface for the state
    const [questions, setQuestions] = useState<Question[]>([]);
    const [input, setInput] = useState<string>('');
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState<string>('');

    const addQuestion = (): void => {
        if (!input.trim()) return;
        const newQuestion: Question = { id: Date.now(), text: input };
        setQuestions([...questions, newQuestion]);
        setInput('');
    };

    const startEdit = (q: Question): void => {
        setEditingId(q.id);
        setEditText(q.text);
    };

    const saveEdit = (id: number): void => {
        setQuestions(questions.map(q => q.id === id ? { ...q, text: editText } : q));
        setEditingId(null);
        setEditText('');
    };

    const deleteQuestion = (id: number): void => {
        setQuestions(questions.filter(q => q.id !== id));
    };

    return (
        <div>
            <input
                value={input}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
                placeholder="New Question"
            />
            <button onClick={addQuestion}>Add</button>
            <ul>
                {questions.map((q) => (
                    <li key={q.id}>
                        {editingId === q.id ? (
                            <>
                                <input
                                    value={editText}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
                                />
                                <button onClick={() => saveEdit(q.id)}>Save</button>
                            </>
                        ) : (
                            <>
                                {q.text}
                                <button onClick={() => startEdit(q)}>Edit</button>
                                <button onClick={() => deleteQuestion(q.id)}>Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}