import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import { foundItems } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Form, Head, Link, router, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Found Items',
        href: foundItems.index().url,
    },
    {
        title: 'Edit Found Item',
    },
];

const categories = ['books', 'electronics', 'wallet', 'keys', 'clothing', 'documents', 'other'];

interface FoundItem {
    id: number;
    title: string;
    description: string;
    category: string;
    location_found: string;
    date_found: string;
    photo: string | null;
}

interface FoundItemsEditProps {
    foundItem: FoundItem;
}

export default function FoundItemsEdit({ foundItem }: FoundItemsEditProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: foundItem.title,
        description: foundItem.description,
        category: foundItem.category,
        location_found: foundItem.location_found,
        date_found: foundItem.date_found.split('T')[0],
        photo: null as File | null,
        _method: 'PUT' as const,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/found-items/${foundItem.id}`, {
            forceFormData: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Found Item" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-4">
                    <Link href={foundItems.show({ found_item: foundItem.id }).url}>
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Edit Found Item</h1>
                        <p className="text-muted-foreground mt-1">
                            Update the details of the found item
                        </p>
                    </div>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Item Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {foundItem.photo && (
                            <div className="mb-6">
                                <Label>Current Photo</Label>
                                <img
                                    src={`/storage/${foundItem.photo}`}
                                    alt={foundItem.title}
                                    className="mt-2 w-full max-w-md h-64 object-cover rounded-lg border"
                                />
                            </div>
                        )}

                        <Form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    required
                                />
                                <InputError message={errors.title} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Description *</Label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                                    required
                                />
                                <InputError message={errors.description} />
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="category">Category *</Label>
                                    <Select
                                        value={data.category}
                                        onValueChange={(value) => setData('category', value)}
                                        required
                                    >
                                        <SelectTrigger id="category">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((cat) => (
                                                <SelectItem key={cat} value={cat}>
                                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.category} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="date_found">Date Found *</Label>
                                    <Input
                                        id="date_found"
                                        name="date_found"
                                        type="date"
                                        value={data.date_found}
                                        onChange={(e) => setData('date_found', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.date_found} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="location_found">Location Found *</Label>
                                <Input
                                    id="location_found"
                                    name="location_found"
                                    value={data.location_found}
                                    onChange={(e) => setData('location_found', e.target.value)}
                                    required
                                />
                                <InputError message={errors.location_found} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="photo">Update Photo (Optional)</Label>
                                <Input
                                    id="photo"
                                    name="photo"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0] || null;
                                        setData('photo', file);
                                    }}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Leave empty to keep current photo
                                </p>
                                <InputError message={errors.photo} />
                            </div>

                            <div className="flex gap-4">
                                <Button type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    Update Item
                                </Button>
                                <Link href={foundItems.show({ found_item: foundItem.id }).url}>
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
