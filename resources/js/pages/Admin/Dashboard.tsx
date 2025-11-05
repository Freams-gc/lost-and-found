import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { dashboard, admin, lostItems, foundItems, claims } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Package, Search, FileText, Users, AlertCircle, CheckCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Admin Dashboard',
    },
];

interface AdminDashboardProps {
    stats: {
        total_lost_items: number;
        total_found_items: number;
        pending_claims: number;
        total_users: number;
        recent_lost_items: Array<{
            id: number;
            title: string;
            status: string;
            created_at: string;
            user: {
                name: string;
            };
        }>;
        recent_found_items: Array<{
            id: number;
            title: string;
            status: string;
            created_at: string;
            user: {
                name: string;
            };
        }>;
        pending_claims_list: Array<{
            id: number;
            status: string;
            created_at: string;
            claimant: {
                name: string;
            };
            lost_item?: {
                title: string;
            };
            found_item?: {
                title: string;
            };
        }>;
    };
}

export default function AdminDashboard({ stats }: AdminDashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <p className="text-muted-foreground mt-1">
                        Overview of the Lost and Found System
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Lost Items</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_lost_items}</div>
                            <Link href={admin.items().url}>
                                <p className="text-xs text-muted-foreground mt-1 hover:underline">
                                    View all items
                                </p>
                            </Link>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Found Items</CardTitle>
                            <Search className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_found_items}</div>
                            <Link href={admin.items().url}>
                                <p className="text-xs text-muted-foreground mt-1 hover:underline">
                                    View all items
                                </p>
                            </Link>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Claims</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.pending_claims}</div>
                            <Link href={admin.claims().url}>
                                <p className="text-xs text-muted-foreground mt-1 hover:underline">
                                    Review claims
                                </p>
                            </Link>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_users}</div>
                            <Link href={admin.users().url}>
                                <p className="text-xs text-muted-foreground mt-1 hover:underline">
                                    Manage users
                                </p>
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Pending Claims */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Pending Claims</CardTitle>
                                <Link href={admin.claims().url}>
                                    <span className="text-sm text-muted-foreground hover:underline">View All</span>
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {stats.pending_claims_list.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No pending claims
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {stats.pending_claims_list.map((claim) => (
                                        <div key={claim.id} className="border rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="font-medium">
                                                    {claim.lost_item?.title || claim.found_item?.title}
                                                </span>
                                                <Badge variant="secondary">Pending</Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Claimant: {claim.claimant.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {new Date(claim.created_at).toLocaleDateString()}
                                            </p>
                                            <Link href={admin.claims().url}>
                                                <span className="text-xs text-primary hover:underline mt-2 inline-block">
                                                    Review →
                                                </span>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold mb-2">Recent Lost Items</h4>
                                    {stats.recent_lost_items.length === 0 ? (
                                        <p className="text-xs text-muted-foreground">No recent items</p>
                                    ) : (
                                        <div className="space-y-2">
                                            {stats.recent_lost_items.map((item) => (
                                                <div key={item.id} className="flex items-center justify-between text-sm">
                                                    <div>
                                                        <Link href={lostItems.show({ lost_item: item.id }).url} className="hover:underline">
                                                            {item.title}
                                                        </Link>
                                                        <p className="text-xs text-muted-foreground">
                                                            by {item.user.name}
                                                        </p>
                                                    </div>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {item.status}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold mb-2">Recent Found Items</h4>
                                    {stats.recent_found_items.length === 0 ? (
                                        <p className="text-xs text-muted-foreground">No recent items</p>
                                    ) : (
                                        <div className="space-y-2">
                                            {stats.recent_found_items.map((item) => (
                                                <div key={item.id} className="flex items-center justify-between text-sm">
                                                    <div>
                                                        <Link href={foundItems.show({ found_item: item.id }).url} className="hover:underline">
                                                            {item.title}
                                                        </Link>
                                                        <p className="text-xs text-muted-foreground">
                                                            by {item.user.name}
                                                        </p>
                                                    </div>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {item.status}
                                                    </Badge>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
