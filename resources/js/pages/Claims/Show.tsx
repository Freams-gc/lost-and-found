import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';
import { claims, lostItems, foundItems } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Package, User, CheckCircle, XCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Claims',
        href: claims.index().url,
    },
];

interface Claim {
    id: number;
    claim_description: string;
    status: string;
    admin_notes: string | null;
    created_at: string;
    verified_at: string | null;
    claimant: {
        id: number;
        name: string;
        email: string;
    };
    lost_item?: {
        id: number;
        title: string;
        category: string;
        location_lost: string;
        date_lost: string;
        photo: string | null;
    };
    found_item?: {
        id: number;
        title: string;
        category: string;
        location_found: string;
        date_found: string;
        photo: string | null;
    };
    verified_by?: {
        id: number;
        name: string;
    };
}

interface ClaimsShowProps {
    claim: Claim;
}

export default function ClaimsShow({ claim }: ClaimsShowProps) {
    const item = claim.lost_item || claim.found_item;
    const isLostItem = !!claim.lost_item;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Claim #${claim.id}`} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-4">
                    <Link href={claims.index().url}>
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="flex-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-bold">Claim #{claim.id}</h1>
                            <Badge variant={
                                claim.status === 'approved' ? 'default' :
                                claim.status === 'rejected' ? 'destructive' : 'secondary'
                            } className="text-sm">
                                {claim.status}
                            </Badge>
                        </div>
                        <p className="text-muted-foreground mt-1">
                            {item?.title}
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Claim Description</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-wrap">{claim.claim_description}</p>
                            </CardContent>
                        </Card>

                        {item && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Item Information</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {item.photo && (
                                            <img
                                                src={`/storage/${item.photo}`}
                                                alt={item.title}
                                                className="w-full max-w-md h-64 object-cover rounded-lg border"
                                            />
                                        )}
                                        <div className="grid gap-4 md:grid-cols-2">
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Type</p>
                                                <p className="mt-1">{isLostItem ? 'Lost Item' : 'Found Item'}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">Category</p>
                                                <p className="mt-1 capitalize">{item.category}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">
                                                    {isLostItem ? 'Location Lost' : 'Location Found'}
                                                </p>
                                                <p className="mt-1">{isLostItem ? item.location_lost : item.location_found}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-muted-foreground">
                                                    {isLostItem ? 'Date Lost' : 'Date Found'}
                                                </p>
                                                <p className="mt-1">
                                                    {new Date(isLostItem ? item.date_lost : item.date_found).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="pt-4">
                                            <Link href={isLostItem ? lostItems.show({ lost_item: item.id }).url : foundItems.show({ found_item: item.id }).url}>
                                                <Button variant="outline">
                                                    View Item Details
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {claim.admin_notes && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Admin Notes</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="whitespace-pre-wrap">{claim.admin_notes}</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Claim Details</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Claimant</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                        <p>{claim.claimant.name}</p>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Submitted</p>
                                    <p className="mt-1">{new Date(claim.created_at).toLocaleString()}</p>
                                </div>
                                {claim.verified_at && (
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Verified</p>
                                        <p className="mt-1">{new Date(claim.verified_at).toLocaleString()}</p>
                                        {claim.verified_by && (
                                            <p className="text-xs text-muted-foreground mt-1">
                                                by {claim.verified_by.name}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {claim.status === 'pending' && (
                            <Card>
                                <CardContent className="pt-6">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Package className="h-4 w-4" />
                                        <p>Your claim is being reviewed by an administrator.</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {claim.status === 'approved' && (
                            <Card className="border-green-200 bg-green-50 dark:bg-green-950">
                                <CardContent className="pt-6">
                                    <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                                        <CheckCircle className="h-5 w-5" />
                                        <p className="font-medium">Claim Approved</p>
                                    </div>
                                    <p className="text-sm text-green-600 dark:text-green-500 mt-2">
                                        Your claim has been approved. Please contact the item owner or finder to arrange pickup.
                                    </p>
                                </CardContent>
                            </Card>
                        )}

                        {claim.status === 'rejected' && (
                            <Card className="border-red-200 bg-red-50 dark:bg-red-950">
                                <CardContent className="pt-6">
                                    <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
                                        <XCircle className="h-5 w-5" />
                                        <p className="font-medium">Claim Rejected</p>
                                    </div>
                                    <p className="text-sm text-red-600 dark:text-red-500 mt-2">
                                        Your claim was rejected. Please review the admin notes for more information.
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
