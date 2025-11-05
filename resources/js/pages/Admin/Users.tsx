import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Users, Package, Search, FileText } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin/dashboard',
    },
    {
        title: 'Users',
    },
];

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
    lost_items_count: number;
    found_items_count: number;
    claims_count: number;
}

interface AdminUsersProps {
    users: {
        data: User[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

const getRoleBadgeVariant = (role: string) => {
    switch (role) {
        case 'admin':
            return 'default';
        case 'staff':
            return 'secondary';
        default:
            return 'outline';
    }
};

export default function AdminUsers({ users }: AdminUsersProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin - Users" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-3xl font-bold">Users</h1>
                    <p className="text-muted-foreground mt-1">
                        Manage system users and their activity
                    </p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>All Users ({users.total})</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {users.data.length === 0 ? (
                            <p className="text-sm text-muted-foreground text-center py-8">
                                No users found
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {users.data.map((user) => (
                                    <div key={user.id} className="border rounded-lg p-4">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-medium">{user.name}</h3>
                                                    <Badge variant={getRoleBadgeVariant(user.role)}>
                                                        {user.role}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    Joined: {new Date(user.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                                            <div className="text-center">
                                                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                                                    <Package className="h-4 w-4" />
                                                </div>
                                                <p className="text-2xl font-bold">{user.lost_items_count}</p>
                                                <p className="text-xs text-muted-foreground">Lost Items</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                                                    <Search className="h-4 w-4" />
                                                </div>
                                                <p className="text-2xl font-bold">{user.found_items_count}</p>
                                                <p className="text-xs text-muted-foreground">Found Items</p>
                                            </div>
                                            <div className="text-center">
                                                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                                                    <FileText className="h-4 w-4" />
                                                </div>
                                                <p className="text-2xl font-bold">{user.claims_count}</p>
                                                <p className="text-xs text-muted-foreground">Claims</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {users.last_page > 1 && (
                            <div className="flex items-center justify-center gap-2 mt-6">
                                <Button variant="outline" disabled={users.current_page === 1}>
                                    Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    Page {users.current_page} of {users.last_page}
                                </span>
                                <Button variant="outline" disabled={users.current_page === users.last_page}>
                                    Next
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
