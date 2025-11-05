import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { dashboard, lostItems, foundItems } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Package, Search, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';
import { router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin/dashboard',
    },
    {
        title: 'All Items',
    },
];

interface Item {
    id: number;
    title: string;
    category: string;
    status: string;
    created_at: string;
    user: {
        id: number;
        name: string;
    };
}

interface AdminItemsProps {
    lostItems: {
        data: Item[];
        current_page: number;
        last_page: number;
    };
    foundItems: {
        data: Item[];
        current_page: number;
        last_page: number;
    };
}

export default function AdminItems({ lostItems, foundItems }: AdminItemsProps) {
    const [deleteItem, setDeleteItem] = useState<{ type: 'lost' | 'found'; id: number } | null>(null);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const handleDelete = () => {
        if (deleteItem) {
            router.delete(`/${deleteItem.type}-items/${deleteItem.id}`, {
                onSuccess: () => {
                    setShowDeleteDialog(false);
                    setDeleteItem(null);
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin - All Items" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-3xl font-bold">All Items</h1>
                    <p className="text-muted-foreground mt-1">
                        Manage all lost and found items in the system
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Lost Items */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Package className="h-5 w-5" />
                                <CardTitle>Lost Items</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {lostItems.data.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No lost items
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {lostItems.data.map((item) => (
                                        <div key={item.id} className="border rounded-lg p-4">
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <Link href={lostItems.show({ lost_item: item.id }).url} className="hover:underline">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                    </Link>
                                                    <p className="text-sm text-muted-foreground">
                                                        by {item.user.name} • {item.category}
                                                    </p>
                                                </div>
                                                <Badge variant="secondary" className="ml-2">
                                                    {item.status}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>{new Date(item.created_at).toLocaleDateString()}</span>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => {
                                                        setDeleteItem({ type: 'lost', id: item.id });
                                                        setShowDeleteDialog(true);
                                                    }}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    {lostItems.last_page > 1 && (
                                        <div className="text-center text-sm text-muted-foreground">
                                            Page {lostItems.current_page} of {lostItems.last_page}
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Found Items */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Search className="h-5 w-5" />
                                <CardTitle>Found Items</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {foundItems.data.length === 0 ? (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No found items
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {foundItems.data.map((item) => (
                                        <div key={item.id} className="border rounded-lg p-4">
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <Link href={foundItems.show({ found_item: item.id }).url} className="hover:underline">
                                                        <h3 className="font-medium">{item.title}</h3>
                                                    </Link>
                                                    <p className="text-sm text-muted-foreground">
                                                        by {item.user.name} • {item.category}
                                                    </p>
                                                </div>
                                                <Badge variant="secondary" className="ml-2">
                                                    {item.status}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>{new Date(item.created_at).toLocaleDateString()}</span>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => {
                                                        setDeleteItem({ type: 'found', id: item.id });
                                                        setShowDeleteDialog(true);
                                                    }}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    {foundItems.last_page > 1 && (
                                        <div className="text-center text-sm text-muted-foreground">
                                            Page {foundItems.current_page} of {foundItems.last_page}
                                        </div>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Delete Dialog */}
                <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Delete Item</DialogTitle>
                            <DialogDescription>
                                Are you sure you want to delete this item? This action cannot be undone.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                                Cancel
                            </Button>
                            <Button variant="destructive" onClick={handleDelete}>
                                Delete
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
