
'use client';

import { BarChart, BookOpen, DollarSign, Factory, Instagram, MessageCircle, Package, Palette, ShoppingCart, User, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getProducts } from '@/lib/products';

const orderData = [
  { id: '1001', customer: 'Rohan M.', product: 'Classic Rakhi Kit', status: 'Shipped', link: '#', date: 'Pending', payment: 'Prepaid' },
  { id: '1002', customer: 'Sneha S.', product: 'Kids Rakhi Kit', status: 'Delivered', link: '#', date: '15 July 2025', payment: 'COD' },
];

const instagramPlan = [
    { day: 'Mon', idea: '“Unboxing our Best Rakhi Kit”', format: 'Reel' },
    { day: 'Tue', idea: '“Behind-the-scenes packing orders”', format: 'Story' },
    { day: 'Wed', idea: '“Combo of the Week”', format: 'Reel/Post' },
    { day: 'Thu', idea: '“3 Quick Gift Ideas under ₹500”', format: 'Carousel' },
    { day: 'Fri', idea: '“Customer Love ❤️ (screenshot msg)”', format: 'Story' },
    { day: 'Sat', idea: '“Custom Combo being created live”', format: 'Reel' },
    { day: 'Sun', idea: '“Flash Deal: 24-hr Rakhi Offer”', format: 'Story' },
];

export default function AdminDashboard() {
  const products = getProducts();
  const SHIPPING_COST = 60; // Example shipping cost
  const PACKING_COST = 20;  // Example packing cost

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-2">Founder's Dashboard</h1>
      <p className="text-muted-foreground mb-8">Your toolkit to manage, sell, and scale ComboKart.</p>
      
      <Tabs defaultValue="trackers" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="trackers">Trackers</TabsTrigger>
          <TabsTrigger value="marketing">Marketing & Content</TabsTrigger>
        </TabsList>

        <TabsContent value="trackers" className="mt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Package /> Inventory Tracker</CardTitle>
                <CardDescription>Track SKUs, stock levels, and reorder alerts.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product Name</TableHead>
                      <TableHead>SKU</TableHead>
                      <TableHead>Stock Qty</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Min Stock Alert</TableHead>
                      <TableHead>Restock Needed?</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((item) => {
                      const needsRestock = item.stock <= item.minStock;
                      return (
                        <TableRow key={item.id} className={needsRestock ? 'bg-destructive/10' : ''}>
                          <TableCell>{item.name}</TableCell>
                          <TableCell>{item.sku}</TableCell>
                          <TableCell>{item.stock}</TableCell>
                          <TableCell>₹{item.price}</TableCell>
                          <TableCell>{item.minStock}</TableCell>
                          <TableCell>
                            <span className={`font-bold ${needsRestock ? 'text-destructive' : 'text-green-600'}`}>
                              {needsRestock ? 'Yes' : 'No'}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShoppingCart /> Order Tracker</CardTitle>
                <CardDescription>Manually track order status and returns.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer Name</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Delivered Date</TableHead>
                      <TableHead>Payment</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orderData.map((item, i) => (
                      <TableRow key={i}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.customer}</TableCell>
                        <TableCell>{item.product}</TableCell>
                        <TableCell>{item.status}</TableCell>
                        <TableCell>{item.date}</TableCell>
                        <TableCell>{item.payment}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><DollarSign /> Profit Calculator</CardTitle>
                <CardDescription>Estimate profit margins for your products.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Cost Price</TableHead>
                      <TableHead>Selling Price</TableHead>
                      <TableHead>Shipping</TableHead>
                      <TableHead>Packing Cost</TableHead>
                      <TableHead>Profit</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((item) => {
                      const profit = item.price - item.costPrice - SHIPPING_COST - PACKING_COST;
                      return (
                        <TableRow key={item.id}>
                          <TableCell>{item.name}</TableCell>
                          <TableCell>₹{item.costPrice}</TableCell>
                          <TableCell>₹{item.price}</TableCell>
                          <TableCell>₹{SHIPPING_COST}</TableCell>
                          <TableCell>₹{PACKING_COST}</TableCell>
                          <TableCell className={`font-bold ${profit > 0 ? 'text-green-600' : 'text-destructive'}`}>
                            ₹{profit.toFixed(2)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="marketing" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2">
                <Card className="col-span-2 md:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MessageCircle /> WhatsApp Scripts</CardTitle>
                        <CardDescription>Auto-replies for your business account.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm bg-secondary/50 p-4 rounded-lg">
                        <div>
                            <h4 className="font-bold">Auto Greet Message:</h4>
                            <p className="text-muted-foreground">Hi! 👋 Welcome to ComboKart — India’s Cutest Combo Kits. Looking for Rakhi kits, Diwali hampers, or a custom combo? Just reply here with: “Order”, “Custom”, or “Bulk”. We’ll respond shortly. ❤️</p>
                        </div>
                         <div>
                            <h4 className="font-bold">Quick Reply for "Track Order":</h4>
                            <p className="text-muted-foreground">Please send your order ID (e.g., #1002)</p>
                        </div>
                        <div>
                            <h4 className="font-bold">Quick Reply for "Custom Combo":</h4>
                            <p className="text-muted-foreground">What’s the occasion and budget? We’ll create something sweet!</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-2 md:col-span-1">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BookOpen /> Customer Thank You Note</CardTitle>
                        <CardDescription>A template for your order inserts.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm bg-secondary/50 p-4 rounded-lg">
                        <p className="text-muted-foreground italic">🧡 Thank you for shopping at ComboKart! Your combo was packed with love in Mumbai and shipped with care. We'd love to see your unboxing! Tag us on Instagram @combokart.in. Need help or want a custom kit? WhatsApp us anytime.</p>
                        <p className="text-right font-semibold">— Chinmay (Founder, ComboKart)</p>
                    </CardContent>
                </Card>

                 <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Instagram /> Instagram Content Plan</CardTitle>
                        <CardDescription>Your next 7 days of content, planned.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Day</TableHead>
                              <TableHead>Content Idea</TableHead>
                              <TableHead>Format</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {instagramPlan.map((item, i) => (
                              <TableRow key={i}>
                                <TableCell className="font-bold">{item.day}</TableCell>
                                <TableCell>{item.idea}</TableCell>
                                <TableCell>{item.format}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                 <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Palette /> Bonus Tools & Resources</CardTitle>
                        <CardDescription>Free tools to help you run your business.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <a href="https://www.capcut.com" target="_blank" className="p-4 border rounded-lg hover:bg-accent">
                            <h4 className="font-bold">CapCut</h4>
                            <p className="text-xs text-muted-foreground">Reel Editing</p>
                        </a>
                        <a href="https://www.canva.com" target="_blank" className="p-4 border rounded-lg hover:bg-accent">
                            <h4 className="font-bold">Canva</h4>
                            <p className="text-xs text-muted-foreground">Templates & Catalogs</p>
                        </a>
                        <a href="https://www.zoho.com/mail/zohomail-pricing.html" target="_blank" className="p-4 border rounded-lg hover:bg-accent">
                            <h4 className="font-bold">Zoho Mail</h4>
                            <p className="text-xs text-muted-foreground">Free Business Email</p>
                        </a>
                        <a href="https://www.interakt.ai" target="_blank" className="p-4 border rounded-lg hover:bg-accent">
                            <h4 className="font-bold">Interakt</h4>
                            <p className="text-xs text-muted-foreground">WhatsApp CRM</p>
                        </a>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
