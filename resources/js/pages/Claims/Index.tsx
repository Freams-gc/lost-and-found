import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { dashboard, claims } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { FileText, Package } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Claims',
    },
];

interface Claim {
    id: number;
    claim_description: string;
    status: string;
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

interface ClaimsIndexProps {
    claims: {
        data: Claim[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        status?: string;
    };
}

export default function ClaimsIndex({ claims, filters }: ClaimsIndexProps) {
    const { data, setData, get } = useForm({
        status: filters.status || '',
    });

    const handleFilter = (value: string) => {
        setData('status', value);
        get('/claims', {
            preserveState: true,
            preserveScroll: true,
            data: { status: value || undefined },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Claims" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">My Claims</h1>
                        <p className="text-muted-foreground mt-1">
                            Track the status of your item claims
                        </p>
                    </div>
                </div>

                {/* Filter */}
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <Select value={data.status} onValueChange={handleFilter}>
                                <SelectTrigger className="w-[200px]">
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="">All Statuses</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="approved">Approved</SelectItem>
                                    <SelectItem value="rejected">Rejected</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Claims List */}
                {claims.data.length === 0 ? (
                    <Card>
                        <CardContent className="py-12 text-center">
                            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">No claims found</h3>
                            <p className="text-muted-foreground">
                                You haven't submitted any claims yet. Browse lost or found items to submit a claim.
                            </p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="space-y-4">
                            {claims.data.map((claim) => (
                                <Card key={claim.id} className="hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Package className="h-4 w-4 text-muted-foreground" />
                                                    <CardTitle className="text-lg">
                                                        {claim.lost_item?.title || claim.found_item?.title}
                                                    </CardTitle>
                                                </div>
                                                <p className="text-sm text-muted-foreground">
                                                    {claim.lost_item ? 'Lost Item' : 'Found Item'}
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
                                        <p className="text-sm mb-4 whitespace-pre-wrap">{claim.claim_description}</p>
                                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                                            <span>
                                                Submitted: {new Date(claim.created_at).toLocaleDateString()}
                                            </span>
                                            {claim.verified_at && (
                                                <span>
                                                    Verified: {new Date(claim.verified_at).toLocaleDateString()}
                                                    {claim.verified_by && ` by ${claim.verified_by.name}`}
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-4">
                                            <Link href={claims.show({ claim: claim.id }).url}>
                                                <Button variant="outline" size="sm">
                                                    View Details
                                                </Button>
                                            </Link>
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
                                    onClick={() => router.get(`/claims?page=${claims.current_page - 1}`)}
                                >
                                    Previous
                                </Button>
                                <span className="text-sm text-muted-foreground">
                                    Page {claims.current_page} of {claims.last_page}
                                </span>
                                <Button
                                    variant="outline"
                                    disabled={claims.current_page === claims.last_page}
                                    onClick={() => router.get(`/claims?page=${claims.current_page + 1}`)}
                                >
                                    Next
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
