import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CreditCard } from 'lucide-react';

interface Transaction {
  id: string;
  courseName: string;
  purchaseDate: string;
  paymentMethod: string;
  amount: string;
  status: 'success' | 'failed';
}

export default function TransactionPage() {
  const { currentUser } = useCart();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (currentUser) {
      const stored = localStorage.getItem(`transactions_${currentUser.id}`);
      if (stored) {
        setTransactions(JSON.parse(stored));
      } else {
        const mockTransactions: Transaction[] = [
          {
            id: '1',
            courseName: 'Cisco CCNA: Complete Networking Course',
            purchaseDate: new Date().toLocaleDateString(),
            paymentMethod: 'Razorpay',
            amount: '₹1,599',
            status: 'success',
          },
        ];
        setTransactions(mockTransactions);
        localStorage.setItem(`transactions_${currentUser.id}`, JSON.stringify(mockTransactions));
      }
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Please login to view your transactions.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3" data-testid="transaction-title">
          <CreditCard className="h-8 w-8 text-primary" />
          Transaction History
        </h1>

        <Card data-testid="transaction-card">
          <CardHeader>
            <CardTitle>Purchased Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <p className="text-muted-foreground text-center py-8" data-testid="no-transactions">
                No transactions found
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course Name</TableHead>
                      <TableHead>Purchase Date</TableHead>
                      <TableHead>Payment Method</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id} data-testid={`transaction-row-${transaction.id}`}>
                        <TableCell className="font-medium">{transaction.courseName}</TableCell>
                        <TableCell>{transaction.purchaseDate}</TableCell>
                        <TableCell>{transaction.paymentMethod}</TableCell>
                        <TableCell>{transaction.amount}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={transaction.status === 'success' ? 'default' : 'destructive'}
                            data-testid={`status-${transaction.id}`}
                          >
                            {transaction.status === 'success' ? 'Success' : 'Failed'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
