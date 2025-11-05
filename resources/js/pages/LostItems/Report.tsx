import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Progress } from '@/components/ui/progress';
import AppLayout from '@/layouts/app-layout';
import { lostItems } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Form, Head, router, useForm } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Check, Upload, MapPin, Calendar, Package, FileText } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: lostItems.index().url,
    },
    {
        title: 'Report Lost Item',
    },
];

const categories = ['books', 'electronics', 'wallet', 'keys', 'clothing', 'documents', 'other'];

export default function LostItemsReport() {
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 3;
    const [preview, setPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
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

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                return data.title && data.category;
            case 2:
                return data.description && data.location_lost && data.date_lost;
            case 3:
                return true; // Photo is optional
            default:
                return false;
        }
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
                        <h1 className="text-3xl font-bold">Report Lost Item</h1>
                        <p className="text-muted-foreground mt-1">
                            Follow these steps to report your lost item
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                <Card className="border-2">
                    <CardContent className="pt-6">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-muted-foreground">Step {currentStep} of {totalSteps}</span>
                                <span className="font-medium">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
                            </div>
                            <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
                        </div>
                        <div className="flex items-center justify-between mt-4">
                            <div className={`flex items-center gap-2 ${currentStep >= 1 ? 'text-orange-600 dark:text-orange-400' : 'text-muted-foreground'}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-orange-100 dark:bg-orange-950' : 'bg-muted'}`}>
                                    {currentStep > 1 ? <Check className="h-4 w-4" /> : <Package className="h-4 w-4" />}
                                </div>
                                <span className="text-sm font-medium">Basic Info</span>
                            </div>
                            <div className={`flex items-center gap-2 ${currentStep >= 2 ? 'text-orange-600 dark:text-orange-400' : 'text-muted-foreground'}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-orange-100 dark:bg-orange-950' : 'bg-muted'}`}>
                                    {currentStep > 2 ? <Check className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                                </div>
                                <span className="text-sm font-medium">Details</span>
                            </div>
                            <div className={`flex items-center gap-2 ${currentStep >= 3 ? 'text-orange-600 dark:text-orange-400' : 'text-muted-foreground'}`}>
                                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-orange-100 dark:bg-orange-950' : 'bg-muted'}`}>
                                    <Upload className="h-4 w-4" />
                                </div>
                                <span className="text-sm font-medium">Photo</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
                    <Card className="max-w-3xl mx-auto border-2">
                        <CardHeader>
                            <CardTitle className="text-xl">
                                {currentStep === 1 && (
                                    <span className="flex items-center gap-2">
                                        <Package className="h-5 w-5" />
                                        Basic Information
                                    </span>
                                )}
                                {currentStep === 2 && (
                                    <span className="flex items-center gap-2">
                                        <FileText className="h-5 w-5" />
                                        Description & Location
                                    </span>
                                )}
                                {currentStep === 3 && (
                                    <span className="flex items-center gap-2">
                                        <Upload className="h-5 w-5" />
                                        Add Photo (Optional)
                                    </span>
                                )}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Step 1: Basic Information */}
                            {currentStep === 1 && (
                                <div className="space-y-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="title">What did you lose? *</Label>
                                        <Input
                                            id="title"
                                            name="title"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            placeholder="e.g., Black Laptop Bag with red strap"
                                            required
                                            className="text-lg"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Be specific - this helps others identify your item
                                        </p>
                                        <InputError message={errors.title} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="category">Category *</Label>
                                        <Select
                                            value={data.category}
                                            onValueChange={(value) => setData('category', value)}
                                            required
                                        >
                                            <SelectTrigger id="category" className="text-lg h-12">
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
                                </div>
                            )}

                            {/* Step 2: Description & Location */}
                            {currentStep === 2 && (
                                <div className="space-y-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="description">Detailed Description *</Label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            placeholder="Provide as much detail as possible: color, brand, size, unique features, marks, or contents..."
                                            className="min-h-[150px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs"
                                            required
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            Include any unique features, marks, or contents that can help identify your item
                                        </p>
                                        <InputError message={errors.description} />
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="location_lost" className="flex items-center gap-2">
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
                                            />
                                            <InputError message={errors.location_lost} />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="date_lost" className="flex items-center gap-2">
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
                                            />
                                            <InputError message={errors.date_lost} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 3: Photo */}
                            {currentStep === 3 && (
                                <div className="space-y-6">
                                    <div className="grid gap-2">
                                        <Label htmlFor="photo">Upload Photo</Label>
                                        <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-orange-500 transition-colors">
                                            {preview ? (
                                                <div className="space-y-4">
                                                    <img
                                                        src={preview}
                                                        alt="Preview"
                                                        className="max-h-64 mx-auto rounded-lg object-contain"
                                                    />
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        onClick={() => {
                                                            setData('photo', null);
                                                            setPreview(null);
                                                        }}
                                                    >
                                                        Remove Photo
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div className="space-y-4">
                                                    <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                                                    <div>
                                                        <Label htmlFor="photo" className="cursor-pointer">
                                                            <span className="text-primary hover:underline">Click to upload</span> or drag and drop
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

                                    <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-lg p-4">
                                        <h4 className="font-semibold mb-2 text-sm">Review Your Information</h4>
                                        <div className="space-y-2 text-sm">
                                            <p><span className="font-medium">Item:</span> {data.title || 'Not specified'}</p>
                                            <p><span className="font-medium">Category:</span> {data.category || 'Not specified'}</p>
                                            <p><span className="font-medium">Location:</span> {data.location_lost || 'Not specified'}</p>
                                            <p><span className="font-medium">Date:</span> {data.date_lost ? new Date(data.date_lost).toLocaleDateString() : 'Not specified'}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between max-w-3xl mx-auto">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Previous
                        </Button>

                        {currentStep < totalSteps ? (
                            <Button
                                type="button"
                                onClick={nextStep}
                                disabled={!isStepValid()}
                                className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600"
                            >
                                Next Step
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                disabled={processing || !isStepValid()}
                                className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600"
                            >
                                {processing && <Spinner />}
                                Submit Report
                            </Button>
                        )}
                    </div>
                </Form>
            </div>
        </AppLayout>
    );
}


