import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import AppLayout from '@/layouts/app-layout';
import lostItems from '@/routes/lost-items';
import { type BreadcrumbItem } from '@/types';
import { Form, Head, router, useForm } from '@inertiajs/react';
import { ArrowLeft, Upload, MapPin, Calendar, Package, FileText, Image as ImageIcon } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Lost Items',
        href: lostItems.index().url,
    },
    {
        title: 'Report Lost Item',
    },
];

const categories = ['books', 'electronics', 'wallet', 'keys', 'clothing', 'documents', 'other'];

export default function LostItemsCreate() {
    const [preview, setPreview] = useState<string | null>(null);
    
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        category: '',
        location_lost: '',
        date_lost: '',
        photo: null as File | null,
    });

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData('photo', file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(lostItems.store().url, {
            forceFormData: true,
            onSuccess: () => {
                router.visit(lostItems.index().url);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Report Lost Item" />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center gap-4">
                    <Link href={lostItems.index().url}>
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-orange-400 dark:from-orange-500 dark:to-orange-300 bg-clip-text text-transparent">
                            Report Lost Item
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Provide details about your lost item to help others find and return it
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3 max-w-6xl mx-auto w-full">
                    {/* Main Form */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="border-2">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Package className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    Item Information
                                </CardTitle>
                                <CardDescription>
                                    Enter the basic details about your lost item
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="title" className="text-base font-semibold">
                                            What did you lose? *
                                        </Label>
                                        <Input
                                            id="title"
                                            name="title"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            placeholder="e.g., Black Laptop Bag with red strap"
                                            required
                                            className="text-lg h-12"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Be specific - include brand, color, size, or unique features
                                        </p>
                                        <InputError message={errors.title} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="category" className="text-base font-semibold">
                                            Category *
                                        </Label>
                                        <Select
                                            value={data.category}
                                            onValueChange={(value) => setData('category', value)}
                                            required
                                        >
                                            <SelectTrigger id="category" className="h-12 text-lg">
                                                <SelectValue placeholder="Select the item category" />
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
                                        <Label htmlFor="description" className="text-base font-semibold flex items-center gap-2">
                                            <FileText className="h-4 w-4" />
                                            Detailed Description *
                                        </Label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            placeholder="Provide detailed description: color, brand, size, unique features, marks, scratches, or any contents that can help identify your item..."
                                            className="min-h-[150px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs resize-none"
                                            required
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Include as much detail as possible to help others identify your item
                                        </p>
                                        <InputError message={errors.description} />
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="location_lost" className="text-base font-semibold flex items-center gap-2">
                                                <MapPin className="h-4 w-4" />
                                                Where did you lose it? *
                                            </Label>
                                            <Input
                                                id="location_lost"
                                                name="location_lost"
                                                value={data.location_lost}
                                                onChange={(e) => setData('location_lost', e.target.value)}
                                                placeholder="e.g., Library, Building A, Room 201"
                                                required
                                                className="h-12"
                                            />
                                            <InputError message={errors.location_lost} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="date_lost" className="text-base font-semibold flex items-center gap-2">
                                                <Calendar className="h-4 w-4" />
                                                When did you lose it? *
                                            </Label>
                                            <Input
                                                id="date_lost"
                                                name="date_lost"
                                                type="date"
                                                value={data.date_lost}
                                                onChange={(e) => setData('date_lost', e.target.value)}
                                                max={new Date().toISOString().split('T')[0]}
                                                required
                                                className="h-12"
                                            />
                                            <InputError message={errors.date_lost} />
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="photo" className="text-base font-semibold flex items-center gap-2">
                                            <ImageIcon className="h-4 w-4" />
                                            Photo (Optional)
                                        </Label>
                                        <div className="border-2 border-dashed rounded-lg p-6 hover:border-orange-500 transition-colors">
                                            {preview ? (
                                                <div className="space-y-4">
                                                    <img
                                                        src={preview}
                                                        alt="Preview"
                                                        className="max-h-64 mx-auto rounded-lg object-contain border"
                                                    />
                                                    <div className="flex gap-2 justify-center">
                                                        <Label htmlFor="photo" className="cursor-pointer">
                                                            <Button type="button" variant="outline" size="sm">
                                                                Change Photo
                                                            </Button>
                                                        </Label>
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => {
                                                                setData('photo', null);
                                                                setPreview(null);
                                                            }}
                                                        >
                                                            Remove
                                                        </Button>
                                                    </div>
                                                    <Input
                                                        id="photo"
                                                        name="photo"
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handlePhotoChange}
                                                        className="hidden"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="text-center space-y-4">
                                                    <div className="flex justify-center">
                                                        <div className="h-16 w-16 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
                                                            <Upload className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Label htmlFor="photo" className="cursor-pointer">
                                                            <span className="text-primary hover:underline font-medium">Click to upload</span> or drag and drop
                                                        </Label>
                                                        <Input
                                                            id="photo"
                                                            name="photo"
                                                            type="file"
                                                            accept="image/*"
                                                            onChange={handlePhotoChange}
                                                            className="hidden"
                                                        />
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">
                                                        PNG, JPG up to 2MB
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            A photo helps others identify your item more easily
                                        </p>
                                        <InputError message={errors.photo} />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <Button 
                                            type="submit" 
                                            disabled={processing}
                                            className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 flex-1"
                                        >
                                            {processing && <Spinner />}
                                            {processing ? 'Submitting...' : 'Submit Report'}
                                        </Button>
                                        <Link href={lostItems.index().url}>
                                            <Button type="button" variant="outline" className="border-2">
                                                Cancel
                                            </Button>
                                        </Link>
                                    </div>
                                </Form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar Help */}
                    <div className="space-y-6">
                        <Card className="border-2 bg-gradient-to-br from-orange-50/50 to-background dark:from-orange-950/20">
                            <CardHeader>
                                <CardTitle className="text-lg">Tips for Better Results</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div className="flex items-start gap-2">
                                    <div className="h-6 w-6 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-xs font-bold text-orange-600 dark:text-orange-400">1</span>
                                    </div>
                                    <div>
                                        <p className="font-medium">Be Specific</p>
                                        <p className="text-muted-foreground text-xs">Include brand, model, color, and unique features</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="h-6 w-6 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-xs font-bold text-orange-600 dark:text-orange-400">2</span>
                                    </div>
                                    <div>
                                        <p className="font-medium">Add a Photo</p>
                                        <p className="text-muted-foreground text-xs">Photos significantly increase match chances</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="h-6 w-6 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <span className="text-xs font-bold text-orange-600 dark:text-orange-400">3</span>
                                    </div>
                                    <div>
                                        <p className="font-medium">Check Regularly</p>
                                        <p className="text-muted-foreground text-xs">Monitor found items and respond to messages</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-2">
                            <CardHeader>
                                <CardTitle className="text-lg">Need Help?</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground space-y-2">
                                <p>
                                    If you need assistance or have questions about reporting a lost item, please contact our support team.
                                </p>
                                <Link href={lostItems.index().url}>
                                    <Button variant="outline" size="sm" className="w-full mt-2">
                                        Browse Lost Items
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

