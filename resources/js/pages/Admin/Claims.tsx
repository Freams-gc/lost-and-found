import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import AppLayout from '@/layouts/app-layout';
import { dashboard, claims } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { FileText, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin/dashboard',
    },
    {
        title: 'Claims',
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
    };
    lost_item?: {
        id: number;
        title: string;
    };
    found_item?: {
        id: number;
        title: string;
    };
    verified_by?: {
        id: number;
        name: string;
    };
}

interface AdminClaimsProps {
    claims: {
        data: Claim[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export default function AdminClaims({ claims }: AdminClaimsProps) {
    const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
    const [showDialog, setShowDialog] = useState(false);
    const { data, setData, put, processing } = useForm({
        status: '',
        admin_notes: '',
    });

    const handleOpenDialog = (claim: Claim) => {
        setSelectedClaim(claim);
        setData({
            status: claim.status,
            admin_notes: claim.admin_notes || '',
        });
        setShowDialog(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedClaim) {
            put(`/claims/${selectedClaim.id}`, {
                onSuccess: () => {
                    setShowDialog(false);
                    setSelectedClaim(null);
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin - Claims" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div>
                    <h1 className="text-3xl font-bold">Manage Claims</h1>
                    <p className="text-muted-foreground mt-1">
                        Review and verify item claims
                    </p>
                </div>

                {claims.data.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No claims</h3>
                            <p className="text-muted-foreground">
                                There are no claims to review at this time.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="space-y-4">
                            {claims.data.map((claim) => (
                                <Card key={claim.id}>
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <CardTitle className="mb-2">
                                                    {claim.lost_item?.title || claim.found_item?.title}
                                                </CardTitle>
                                                <p className="text-sm text-muted-foreground">
                                                    Claimant: {claim.claimant.name}
                                                </p>
                                            </div>
                                            <Badge variant={
                                                claim.status === 'approved' ? 'default' :
                                                claim.status === 'rejected' ? 'destructive' : 'secondary'
                                            }>
                                                {claim.status}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-sm font-medium mb-1">Claim Description</p>
                                                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                                    {claim.claim_description}
                                                </p>
                                            </div>
                                            {claim.admin_notes && (
                                                <div>
                                                    <p className="text-sm font-medium mb-1">Admin Notes</p>
                                                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                                                        {claim.admin_notes}
                                                    </p>
                                                </div>
                                            )}
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span>
                                                    Submitted: {new Date(claim.created_at).toLocaleString()}
                                                </span>
                                                {claim.verified_at && (
                                                    <span>
                                                        Verified: {new Date(claim.verified_at).toLocaleString()}
                                                        {claim.verified_by && ` by ${claim.verified_by.name}`}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleOpenDialog(claim)}
                                                >
                                                    Review Claim
                                                </Button>
                                                <Link href={claims.show({ claim: claim.id }).url}>
                                                    <Button variant="outline" size="sm">
                                                        View Details
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Pagination */}
                        {claims.last_page > 1 && (
                            <div className="flex items-center justify-center gap-2">
                                <Button
                                    variant="outline"
                                    disabled={claims.current_page === 1}
                                    onClick={() => router.get(`/admin/claims?page=${claims.current_page - 1}`)}
                                >
                                    Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    Page {claims.current_page} of {claims.last_page}
                                </span>
                                <Button
                                    variant="outline"
                                    disabled={claims.current_page === claims.last_page}
                                    onClick={() => router.get(`/admin/claims?page=${claims.current_page + 1}`)}
                                >
                                    Next
                                </Button>
                            </div>
                        )}
                    </>
                )}

                {/* Review Dialog */}
                <Dialog open={showDialog} onOpenChange={setShowDialog}>
                    <DialogContent className="max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>Review Claim</DialogTitle>
                            <DialogDescription>
                                Update the status of this claim and add admin notes if needed.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-2">
                                <Label htmlFor="status">Status *</Label>
                                <Select
                                    value={data.status}
                                    onValueChange={(value) => setData('status', value)}
                                    required
                                >
                                    <SelectTrigger id="status">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="approved">Approved</SelectItem>
                                        <SelectItem value="rejected">Rejected</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="admin_notes">Admin Notes</Label>
                                <textarea
                                    id="admin_notes"
                                    value={data.admin_notes}
                                    onChange={(e) => setData('admin_notes', e.target.value)}
                                    placeholder="Add notes about the verification process..."
                                    className="min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                                />
                            </div>
                            <DialogFooter>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowDialog(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Saving...' : 'Update Claim'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AppLayout>
    );
}
