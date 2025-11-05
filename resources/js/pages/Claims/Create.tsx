import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import { claims } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Form, Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Claims',
        href: claims.index().url,
    },
    {
        title: 'Submit Claim',
    },
];

interface ClaimsCreateProps {
    lost_item_id?: number;
    found_item_id?: number;
    item?: {
        title: string;
        category: string;
    };
}

export default function ClaimsCreate({ lost_item_id, found_item_id, item }: ClaimsCreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        lost_item_id: lost_item_id || null,
        found_item_id: found_item_id || null,
        claim_description: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(claims.store().url, {
            onSuccess: () => {
                router.visit(claims.index().url);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Submit Claim" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-4">
                    <Link href={claims.index().url}>
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Submit Claim</h1>
                        <p className="text-muted-foreground mt-1">
                            Provide details to verify ownership of this item
                        </p>
                    </div>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Claim Details</CardTitle>
                        {item && (
                            <p className="text-sm text-muted-foreground mt-2">
                                Claiming: <span className="font-medium">{item.title}</span> ({item.category})
                            </p>
                        )}
                    </CardHeader>
                    <CardContent>
                        <Form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-2">
                                <Label htmlFor="claim_description">Description *</Label>
                                <textarea
                                    id="claim_description"
                                    name="claim_description"
                                    value={data.claim_description}
                                    onChange={(e) => setData('claim_description', e.target.value)}
                                    placeholder="Describe the item in detail, including any unique features, marks, or contents that can help verify your ownership..."
                                    className="min-h-[150px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                                    required
                                />
                                <p className="text-xs text-muted-foreground">
                                    Provide as much detail as possible to help verify your claim
                                </p>
                                <InputError message={errors.claim_description} />
                            </div>

                            <div className="flex gap-4">
                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    Submit Claim
                                </Button>
                                <Link href={claims.index().url}>
                                    <Button type="button" variant="outline">
                                        Cancel
                                    </Button>
                                </Link>
                            </div>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
