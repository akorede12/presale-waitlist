'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/app/hooks/auth';

interface WaitlistEntry {
    id: string;
    firstName: string;
    emailAddress: string;
    tokenizingAssets: boolean;
    tokenizeInterests: string[];
    learningTechnology: boolean;
    presalesFreebies: boolean;
    createdAt: string;
}

export default function WaitlistAdminPage() {
    const { user, isLoggedIn, isLoading: authLoading, login, logout, api } = useAuth();
    const [entries, setEntries] = useState<WaitlistEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<'all' | 'tokenizing' | 'learning' | 'presales'>('all');
    const [progress, setProgress] = useState<{ current: number; total: number; status: string } | null>(null);
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    // Demo data
    const demoEntries: WaitlistEntry[] = [
        {
            id: '1',
            firstName: 'Alexandra',
            emailAddress: 'alexandra.chen@example.com',
            tokenizingAssets: true,
            tokenizeInterests: ['Real Estate', 'Music Catalogs'],
            learningTechnology: false,
            presalesFreebies: true,
            createdAt: '2024-01-15T10:30:00Z'
        },
        {
            id: '2',
            firstName: 'Marcus',
            emailAddress: 'marcus.rodriguez@example.com',
            tokenizingAssets: false,
            tokenizeInterests: [],
            learningTechnology: true,
            presalesFreebies: false,
            createdAt: '2024-01-16T14:22:00Z'
        },
        {
            id: '3',
            firstName: 'Sophie',
            emailAddress: 'sophie.williams@example.com',
            tokenizingAssets: true,
            tokenizeInterests: ['Agriculture', 'Startups', 'Intellectual Property'],
            learningTechnology: true,
            presalesFreebies: true,
            createdAt: '2024-01-17T09:15:00Z'
        },
        {
            id: '4',
            firstName: 'James',
            emailAddress: 'james.anderson@example.com',
            tokenizingAssets: true,
            tokenizeInterests: ['Movies', 'Real Estate'],
            learningTechnology: false,
            presalesFreebies: true,
            createdAt: '2024-01-18T16:45:00Z'
        },
        {
            id: '5',
            firstName: 'Priya',
            emailAddress: 'priya.sharma@example.com',
            tokenizingAssets: false,
            tokenizeInterests: [],
            learningTechnology: true,
            presalesFreebies: false,
            createdAt: '2024-01-19T11:20:00Z'
        },
        {
            id: '6',
            firstName: 'David',
            emailAddress: 'david.miller@example.com',
            tokenizingAssets: true,
            tokenizeInterests: ['Music Catalogs'],
            learningTechnology: true,
            presalesFreebies: true,
            createdAt: '2024-01-20T13:10:00Z'
        },
        {
            id: '7',
            firstName: 'Emma',
            emailAddress: 'emma.wilson@example.com',
            tokenizingAssets: false,
            tokenizeInterests: [],
            learningTechnology: false,
            presalesFreebies: true,
            createdAt: '2024-01-21T08:55:00Z'
        },
        {
            id: '8',
            firstName: 'Carlos',
            emailAddress: 'carlos.martinez@example.com',
            tokenizingAssets: true,
            tokenizeInterests: ['Agriculture', 'Real Estate'],
            learningTechnology: false,
            presalesFreebies: false,
            createdAt: '2024-01-22T15:30:00Z'
        },
        {
            id: '9',
            firstName: 'Lisa',
            emailAddress: 'lisa.johnson@example.com',
            tokenizingAssets: false,
            tokenizeInterests: [],
            learningTechnology: true,
            presalesFreebies: true,
            createdAt: '2024-01-23T12:05:00Z'
        },
        {
            id: '10',
            firstName: 'Benjamin',
            emailAddress: 'benjamin.carter@example.com',
            tokenizingAssets: true,
            tokenizeInterests: ['Startups', 'Intellectual Property', 'Movies'],
            learningTechnology: true,
            presalesFreebies: false,
            createdAt: '2024-01-24T17:40:00Z'
        }
    ];

    useEffect(() => {
        // Simulate API call with demo data
        const loadDemoData = async () => {
            setLoading(true);
            setProgress({ current: 0, total: 3, status: 'Loading demo data...' });

            await new Promise(resolve => setTimeout(resolve, 800));
            setProgress({ current: 1, total: 3, status: 'Processing entries...' });

            await new Promise(resolve => setTimeout(resolve, 600));
            setProgress({ current: 2, total: 3, status: 'Finalizing data...' });

            await new Promise(resolve => setTimeout(resolve, 400));

            setEntries(demoEntries);
            setProgress(null);
            setLoading(false);
        };

        loadDemoData();
    }, []);

    const fetchWaitlistEntries = async (retryCount = 0): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            setProgress({ current: 0, total: 1, status: 'Loading demo entries...' });

            // Use demo data instead of API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            setEntries(demoEntries);
            setProgress(null);

        } catch (err: any) {
            console.error('❌ Demo data error:', err);
            setError('Failed to load demo data');
            setProgress(null);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async () => {
        if (!loginData.email || !loginData.password) {
            setError('Please enter both email and password');
            return;
        }

        const result = await login(loginData.email, loginData.password);
        if (!result.success) {
            setError(result.error || 'Login failed');
        } else {
            setError(null);
        }
    };

    const filteredEntries = entries.filter(entry => {
        switch (filter) {
            case 'tokenizing':
                return entry.tokenizingAssets;
            case 'learning':
                return entry.learningTechnology;
            case 'presales':
                return entry.presalesFreebies;
            default:
                return true;
        }
    });

    const getTotalCounts = () => ({
        total: entries.length,
        tokenizing: entries.filter(e => e.tokenizingAssets).length,
        learning: entries.filter(e => e.learningTechnology).length,
        presales: entries.filter(e => e.presalesFreebies).length,
    });

    const counts = getTotalCounts();

    return (
        <div className="min-h-screen bg-gray-900 text-white p-4 pt-30">
            <div className="max-w-6xl mx-auto">
                {/* Header with user info and logout */}
                <header className="mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-[#26D7DE] mb-2">
                                Waitlist Registrations
                            </h1>
                            <p className="text-[#DEE2F7]">
                                Administrator Dashboard • {entries.length} total registrations
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => fetchWaitlistEntries()}
                                className="px-4 py-2 bg-[#26D7DE] hover:bg-[#26D7DE]/80 text-gray-900 rounded-lg text-sm font-bold"
                            >
                                Refresh
                            </button>
                            <button
                                onClick={logout}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white text-sm"
                            >
                                Sign Out
                            </button>
                        </div>
                    </div>
                </header>

                {error && (
                    <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                        <p className="text-red-200 font-semibold">Data Loading Issue</p>
                        <p className="text-red-200 mt-1">{error}</p>
                        <div className="mt-3 flex gap-2">
                            <button
                                onClick={() => fetchWaitlistEntries()}
                                className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-white"
                            >
                                Try Again
                            </button>
                            <button
                                onClick={() => setError(null)}
                                className="px-4 py-2 bg-gray-500 hover:bg-gray-600 rounded-lg text-white"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-[#DEE2F7]/12 border border-[#DEE2F7]/20 rounded-lg p-4">
                        <div className="text-2xl font-bold text-[#26D7DE]">{counts.total}</div>
                        <div className="text-[#DEE2F7] text-sm">Total Registrations</div>
                    </div>
                    <div className="bg-[#DEE2F7]/12 border border-[#DEE2F7]/20 rounded-lg p-4">
                        <div className="text-2xl font-bold text-[#26D7DE]">{counts.tokenizing}</div>
                        <div className="text-[#DEE2F7] text-sm">Asset Digitization</div>
                    </div>
                    <div className="bg-[#DEE2F7]/12 border border-[#DEE2F7]/20 rounded-lg p-4">
                        <div className="text-2xl font-bold text-[#26D7DE]">{counts.learning}</div>
                        <div className="text-[#DEE2F7] text-sm">Technology Education</div>
                    </div>
                    <div className="bg-[#DEE2F7]/12 border border-[#DEE2F7]/20 rounded-lg p-4">
                        <div className="text-2xl font-bold text-[#26D7DE]">{counts.presales}</div>
                        <div className="text-[#DEE2F7] text-sm">Early Access</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="mb-6 flex flex-wrap gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-lg border transition-colors ${filter === 'all'
                            ? 'bg-[#26D7DE] border-[#26D7DE] text-gray-900'
                            : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/20 text-[#DEE2F7]'
                            }`}
                    >
                        All Entries ({counts.total})
                    </button>
                    <button
                        onClick={() => setFilter('tokenizing')}
                        className={`px-4 py-2 rounded-lg border transition-colors ${filter === 'tokenizing'
                            ? 'bg-[#26D7DE] border-[#26D7DE] text-gray-900'
                            : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/20 text-[#DEE2F7]'
                            }`}
                    >
                        Digitizing Assets ({counts.tokenizing})
                    </button>
                    <button
                        onClick={() => setFilter('learning')}
                        className={`px-4 py-2 rounded-lg border transition-colors ${filter === 'learning'
                            ? 'bg-[#26D7DE] border-[#26D7DE] text-gray-900'
                            : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/20 text-[#DEE2F7]'
                            }`}
                    >
                        Learning Platform ({counts.learning})
                    </button>
                    <button
                        onClick={() => setFilter('presales')}
                        className={`px-4 py-2 rounded-lg border transition-colors ${filter === 'presales'
                            ? 'bg-[#26D7DE] border-[#26D7DE] text-gray-900'
                            : 'bg-[#DEE2F7]/12 border-[#DEE2F7]/20 text-[#DEE2F7]'
                            }`}
                    >
                        Early Investment ({counts.presales})
                    </button>
                </div>

                {/* Entries Table */}
                <div className="bg-[#DEE2F7]/12 border border-[#DEE2F7]/20 rounded-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[#DEE2F7]/20">
                                    <th className="text-left p-4 text-[#26D7DE]">Participant</th>
                                    <th className="text-left p-4 text-[#26D7DE]">Contact Email</th>
                                    <th className="text-left p-4 text-[#26D7DE]">Asset Interests</th>
                                    <th className="text-left p-4 text-[#26D7DE]">Engagement Type</th>
                                    <th className="text-left p-4 text-[#26D7DE]">Registration Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEntries.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-[#DEE2F7]">
                                            {entries.length === 0 ? 'Loading registration data...' : 'No matches for selected filter'}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredEntries.map((entry) => (
                                        <tr
                                            key={entry.id}
                                            className="border-b border-[#DEE2F7]/10 hover:bg-[#DEE2F7]/5 transition-colors"
                                        >
                                            <td className="p-4 text-[#DEE2F7] font-medium">
                                                {entry.firstName}
                                            </td>
                                            <td className="p-4 text-[#DEE2F7]">
                                                {entry.emailAddress}
                                            </td>
                                            <td className="p-4">
                                                {entry.tokenizeInterests.length > 0 ? (
                                                    <div className="flex flex-wrap gap-1">
                                                        {entry.tokenizeInterests.map((interest, index) => (
                                                            <span
                                                                key={index}
                                                                className="px-2 py-1 bg-[#26D7DE]/20 text-[#26D7DE] text-xs rounded"
                                                            >
                                                                {interest}
                                                            </span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-[#DEE2F7]/50 text-sm">Not specified</span>
                                                )}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex flex-wrap gap-2">
                                                    {entry.tokenizingAssets && (
                                                        <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded">
                                                            Asset Digitization
                                                        </span>
                                                    )}
                                                    {entry.learningTechnology && (
                                                        <span className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded">
                                                            Learning
                                                        </span>
                                                    )}
                                                    {entry.presalesFreebies && (
                                                        <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded">
                                                            Early Access
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-4 text-[#DEE2F7] text-sm">
                                                {new Date(entry.createdAt).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Demo Data Notice */}
                <div className="mt-6 p-4 bg-[#DEE2F7]/10 border border-[#DEE2F7]/20 rounded-lg text-center">
                    <p className="text-[#DEE2F7] text-sm">
                        📊 Displaying demonstration data with {entries.length} sample registrations
                    </p>
                </div>

            </div>
        </div>
    );
}