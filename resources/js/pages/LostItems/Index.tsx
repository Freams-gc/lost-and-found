import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { lostItems } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { PlusCircle, Search, Package } from 'lucide-react';
import { FormEvent } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Lost Items',
    },
];

interface LostItem {
    id: number;
    title: string;
    description: string;
    category: string;
    location_lost: string;
    date_lost: string;
    photo: string | null;
    status: string;
    created_at: string;
    user: {
        id: number;
        name: string;
    };
}

interface LostItemsIndexProps {
    lostItems: {
        data: LostItem[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        search?: string;
        category?: string;
        status?: string;
    };
}

const categories = ['books', 'electronics', 'wallet', 'keys', 'clothing', 'documents', 'other'];

export default function LostItemsIndex({ lostItems: lostItemsData, filters }: LostItemsIndexProps) {
    const { auth } = usePage().props;
    const { data, setData, get } = useForm({
        search: filters.search || '',
        category: filters.category || '',
        status: filters.status || '',
    });

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        get(lostItems.index().url, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        setData({
            search: '',
            category: '',
            status: '',
        });
        router.get(lostItems.index().url);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Lost Items" />
            <div className="flex h-full flex-1 flex-col gap-8 overflow-x-auto rounded-xl p-6">
                {/* Header with gradient */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-400 dark:from-orange-500 dark:to-orange-300 bg-clip-text text-transparent">
                            Lost Items
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Browse and search for lost items reported by the community
                        </p>
                    </div>
                    {auth.user && (
                        <Link href={lostItems.create().url}>
                            <Button className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Report Lost Item
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Search and Filters with modern design */}
                <Card className="border-2 bg-gradient-to-br from-background to-orange-50/30 dark:to-orange-950/20">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-xl flex items-center gap-2">
                            <Search className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                            Search & Filter
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSearch} className="grid gap-4 md:grid-cols-4">
                            <div className="md:col-span-2">
                                <Input
                                    type="text"
                                    placeholder="Search by title, description, or location..."
                                    value={data.search}
                                    onChange={(e) => setData('search', e.target.value)}
                                    className="border-2 focus:border-orange-500 focus:ring-orange-500/20"
                                />
                            </div>
                            <Select value={data.category} onValueChange={(value) => setData('category', value)}>
                                <SelectTrigger className="border-2">
                                    <SelectValue placeholder="Category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="">All Categories</SelectItem>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat} value={cat}>
                                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <div className="flex gap-2">
                                <Button type="submit" variant="default" className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600">
                                    <Search className="mr-2 h-4 w-4" />
                                    Search
                                </Button>
                                <Button type="button" variant="outline" onClick={handleReset} className="border-2">
                                    Reset
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Results */}
                {lostItemsData.data.length === 0 ? (
                    <Card className="border-2">
                        <CardContent className="py-16 text-center">
                            <div className="mx-auto h-20 w-20 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center mb-6">
                                <Package className="h-10 w-10 text-orange-600 dark:text-orange-400" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No lost items found</h3>
                            <p className="text-muted-foreground mb-6 text-lg">
                                {data.search || data.category
                                    ? 'Try adjusting your search filters'
                                    : 'Be the first to report a lost item'}
                            </p>
                            {!data.search && !data.category && auth.user && (
                                <Link href={lostItems.create().url}>
                                    <Button className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600">
                                        <PlusCircle className="mr-2 h-4 w-4" />
                                        Report Lost Item
                                    </Button>
                                </Link>
                            )}
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {lostItemsData.data.map((item) => (
                                <Link key={item.id} href={lostItems.show({ lost_item: item.id }).url}>
                                    <Card className="border-2 hover:border-orange-500/50 hover:shadow-xl transition-all duration-300 cursor-pointer h-full group overflow-hidden bg-gradient-to-br from-background to-orange-50/20 dark:to-orange-950/10">
                                        {item.photo && (
                                            <div className="relative overflow-hidden">
                                                <img
                                                    src={`/storage/${item.photo}`}
                                                    alt={item.title}
                                                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                                <div className="absolute top-2 right-2">
                                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-600 text-white capitalize">
                                                        {item.status}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                        <CardHeader className={item.photo ? '' : 'pt-6'}>
                                            <CardTitle className="line-clamp-2 text-lg group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                                                {item.title}
                                            </CardTitle>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="px-2 py-1 text-xs font-medium rounded-md bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 capitalize">
                                                    {item.category}
                                                </span>
                                                <span className="text-xs text-muted-foreground">•</span>
                                                <span className="text-xs text-muted-foreground">{item.location_lost}</span>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                                                {item.description}
                                            </p>
                                            <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t">
                                                <span className="flex items-center gap-1">
                                                    Lost: {new Date(item.date_lost).toLocaleDateString()}
                                                </span>
                                                {!item.photo && (
                                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-600 text-white capitalize">
                                                        {item.status}
                                                    </span>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>

                        {/* Pagination with modern design */}
                        {lostItemsData.last_page > 1 && (
                            <div className="flex items-center justify-center gap-4 pt-4">
                                <Button
                                    variant="outline"
                                    disabled={lostItemsData.current_page === 1}
                                    onClick={() => router.get(lostItems.index({ query: { page: lostItemsData.current_page - 1 } }).url)}
                                    className="border-2 disabled:opacity-50"
                                >
                                    Previous
                                </Button>
                                <span className="text-sm font-medium text-muted-foreground px-4 py-2 bg-muted rounded-lg">
                                    Page {lostItemsData.current_page} of {lostItemsData.last_page}
                                </span>
                                <Button
                                    variant="outline"
                                    disabled={lostItemsData.current_page === lostItemsData.last_page}
                                    onClick={() => router.get(lostItems.index({ query: { page: lostItemsData.current_page + 1 } }).url)}
                                    className="border-2 disabled:opacity-50"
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
