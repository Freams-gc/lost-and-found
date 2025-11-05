import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { foundItems, claims, messages } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, MessageSquare, Trash2, User } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Found Items',
        href: foundItems.index().url,
    },
];

interface FoundItem {
    id: number;
    title: string;
    description: string;
    category: string;
    location_found: string;
    date_found: string;
    photo: string | null;
    status: string;
    created_at: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
    claims?: Array<{
        id: number;
        claim_description: string;
        status: string;
        claimant: {
            id: number;
            name: string;
        };
    }>;
}

interface FoundItemShowProps {
    foundItem: FoundItem;
    auth: {
        user: {
            id: number;
        } | null;
        can: {
            update: boolean;
            delete: boolean;
        };
    };
}

export default function FoundItemsShow({ foundItem, auth }: FoundItemShowProps) {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const handleDelete = () => {
        router.delete(foundItems.destroy({ found_item: foundItem.id }).url, {
            onSuccess: () => {
                router.visit(foundItems.index().url);
            },
        });
    };

    const canEdit = auth.user?.id === foundItem.user.id;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={foundItem.title} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={foundItems.index().url}>
                            <Button variant="ghost" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold">{foundItem.title}</h1>
                            <p className="text-muted-foreground mt-1">
                                Found by {foundItem.user.name}
                            </p>
                        </div>
                    </div>
                    {canEdit && (
                        <div className="flex gap-2">
                            <Link href={foundItems.edit({ found_item: foundItem.id }).url}>
                                <Button variant="outline">
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                </Button>
                            </Link>
                            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                                <DialogTrigger asChild>
                                    <Button variant="destructive">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Delete Found Item</DialogTitle>
                                        <DialogDescription>
                                            Are you sure you want to delete this found item? This action cannot be undone.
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
                    )}
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        {foundItem.photo && (
                            <Card>
                                <CardContent className="p-0">
                                    <img
                                        src={`/storage/${foundItem.photo}`}
                                        alt={foundItem.title}
                                        className="w-full h-auto rounded-lg"
                                    />
                                </CardContent>
                            </Card>
                        )}

                        <Card>
                            <CardHeader>
                                <CardTitle>Description</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-wrap">{foundItem.description}</p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Item Information</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Category</p>
                                    <p className="mt-1 capitalize">{foundItem.category}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Location Found</p>
                                    <p className="mt-1">{foundItem.location_found}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Date Found</p>
                                    <p className="mt-1">{new Date(foundItem.date_found).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Status</p>
                                    <Badge className="mt-1 capitalize" variant={
                                        foundItem.status === 'claimed' ? 'default' : 'secondary'
                                    }>
                                        {foundItem.status}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        {foundItem.claims && foundItem.claims.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Claims</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {foundItem.claims.map((claim) => (
                                            <div key={claim.id} className="border rounded-lg p-4">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4 text-muted-foreground" />
                                                        <span className="font-medium">{claim.claimant.name}</span>
                                                    </div>
                                                    <Badge variant={
                                                        claim.status === 'approved' ? 'default' :
                                                        claim.status === 'rejected' ? 'destructive' : 'secondary'
                                                    }>
                                                        {claim.status}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{claim.claim_description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Finder</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Found by</p>
                                    <p className="mt-1">{foundItem.user.name}</p>
                                </div>
                                {auth.user && auth.user.id !== foundItem.user.id && (
                                    <Link href={messages.index({ query: { conversation_with: foundItem.user.id, found_item_id: foundItem.id } }).url}>
                                        <Button className="w-full">
                                            <MessageSquare className="mr-2 h-4 w-4" />
                                            Send Message
                                        </Button>
                                    </Link>
                                )}
                            </CardContent>
                        </Card>

                        {auth.user && auth.user.id !== foundItem.user.id && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Claim This Item</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground mb-4">
                                        If you believe this is your lost item, you can submit a claim.
                                    </p>
                                    <Link href={claims.create({ query: { found_item_id: foundItem.id } }).url}>
                                        <Button className="w-full" variant="outline">
                                            Submit Claim
                                        </Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
