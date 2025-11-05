import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard, lostItems, foundItems } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Package, Search, ArrowRight, HelpCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Report Item',
    },
];

export default function ReportIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Report Item" />
            <div className="flex h-full flex-1 flex-col gap-8 overflow-x-auto rounded-xl p-6">
                <div className="space-y-2 text-center max-w-2xl mx-auto">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-green-600 dark:from-orange-500 dark:to-green-500 bg-clip-text text-transparent">
                        Report an Item
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Help reunite people with their belongings. Choose whether you've lost something or found something.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mt-8">
                    {/* Lost Item Card */}
                    <Card className="border-2 hover:border-orange-500/50 hover:shadow-xl transition-all duration-300 group overflow-hidden bg-gradient-to-br from-background to-orange-50/20 dark:to-orange-950/10">
                        <CardHeader className="pb-4">
                            <div className="h-16 w-16 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:scale-110 transition-all duration-300">
                                <Search className="h-8 w-8 text-orange-600 dark:text-orange-400 group-hover:text-white transition-colors" />
                            </div>
                            <CardTitle className="text-2xl">I Lost Something</CardTitle>
                            <CardDescription className="text-base">
                                Report an item you've lost to help others find and return it to you
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <ArrowRight className="h-4 w-4 mt-0.5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                                    <span>Describe what you lost in detail</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowRight className="h-4 w-4 mt-0.5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                                    <span>Upload a photo if available</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowRight className="h-4 w-4 mt-0.5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                                    <span>Provide location and date information</span>
                                </li>
                            </ul>
                            <Link href="/lost-items/report" className="block">
                                <Button className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300">
                                    Report Lost Item
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Found Item Card */}
                    <Card className="border-2 hover:border-green-500/50 hover:shadow-xl transition-all duration-300 group overflow-hidden bg-gradient-to-br from-background to-green-50/20 dark:to-green-950/10">
                        <CardHeader className="pb-4">
                            <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center mb-4 group-hover:bg-green-500 group-hover:scale-110 transition-all duration-300">
                                <Package className="h-8 w-8 text-green-600 dark:text-green-400 group-hover:text-white transition-colors" />
                            </div>
                            <CardTitle className="text-2xl">I Found Something</CardTitle>
                            <CardDescription className="text-base">
                                Report an item you've found to help the owner reclaim it
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li className="flex items-start gap-2">
                                    <ArrowRight className="h-4 w-4 mt-0.5 text-green-600 dark:text-green-400 flex-shrink-0" />
                                    <span>Describe the found item in detail</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowRight className="h-4 w-4 mt-0.5 text-green-600 dark:text-green-400 flex-shrink-0" />
                                    <span>Upload a photo of the item</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <ArrowRight className="h-4 w-4 mt-0.5 text-green-600 dark:text-green-400 flex-shrink-0" />
                                    <span>Share where and when you found it</span>
                                </li>
                            </ul>
                            <Link href="/found-items/report" className="block">
                                <Button className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 shadow-lg hover:shadow-xl transition-all duration-300">
                                    Report Found Item
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                {/* Help Section */}
                <Card className="max-w-4xl mx-auto mt-8 border-2 bg-gradient-to-br from-background to-muted/20">
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <CardTitle>Need Help?</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <h4 className="font-semibold mb-2">Tips for Reporting Lost Items</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Be as specific as possible with descriptions</li>
                                    <li>• Include unique features or marks</li>
                                    <li>• Provide accurate location and time information</li>
                                    <li>• Check found items regularly</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Tips for Reporting Found Items</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                    <li>• Take clear photos from multiple angles</li>
                                    <li>• Note any identifying marks or features</li>
                                    <li>• Keep the item safe until claimed</li>
                                    <li>• Respond promptly to messages</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

