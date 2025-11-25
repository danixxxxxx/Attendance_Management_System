import { File } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { attendanceRecords } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { format } from 'date-fns';

export default function ReportsPage() {
  return (
    <Tabs defaultValue="weekly">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="yearly">Yearly</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="outline">
            <File className="h-3.5 w-3.5 mr-2" />
            Export
          </Button>
        </div>
      </div>
      <TabsContent value="weekly">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance Report</CardTitle>
            <CardDescription>
              A detailed log of attendance for the current week.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Check-in Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                         <Avatar className="h-9 w-9">
                          <AvatarImage src={record.userAvatar} alt={record.userName} />
                          <AvatarFallback>{record.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{record.userName}</span>
                      </div>
                    </TableCell>
                    <TableCell>{format(record.checkInTime, 'PPP')}</TableCell>
                    <TableCell>{format(record.checkInTime, 'p')}</TableCell>
                    <TableCell>
                      <Badge variant={record.status === 'On Time' ? 'secondary' : 'destructive'} 
                             className={record.status === 'On Time' ? 'text-green-600 border-green-200 bg-green-50' : ''}>
                        {record.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
