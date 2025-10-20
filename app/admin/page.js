'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { GraduationCap, Users, Calendar, BookOpen, FileText, Image as ImageIcon, Inbox, Plus, Pencil, Trash2, LogOut, LayoutDashboard, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Data states
  const [programs, setPrograms] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});

  // Login state
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ email: '', password: '', name: '' });
  const [isRegister, setIsRegister] = useState(false);

  // Form states
  const [editingItem, setEditingItem] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const userData = await res.json();
        setUser(userData);
        fetchAllData();
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    }
    setLoading(false);
  };

  const fetchAllData = async () => {
    try {
      const [progRes, facRes, annRes, evtRes, galRes, appRes, statsRes] = await Promise.all([
        fetch('/api/programs'),
        fetch('/api/faculty'),
        fetch('/api/announcements'),
        fetch('/api/events'),
        fetch('/api/gallery'),
        fetch('/api/applications'),
        fetch('/api/stats')
      ]);

      if (progRes.ok) setPrograms(await progRes.json());
      if (facRes.ok) setFaculty(await facRes.json());
      if (annRes.ok) setAnnouncements(await annRes.json());
      if (evtRes.ok) setEvents(await evtRes.json());
      if (galRes.ok) setGallery(await galRes.json());
      if (appRes.ok) setApplications(await appRes.json());
      if (statsRes.ok) setStats(await statsRes.json());
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        fetchAllData();
      } else {
        alert(data.error || 'Login failed');
      }
    } catch (error) {
      alert('Login error');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData)
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        fetchAllData();
      } else {
        alert(data.error || 'Registration failed');
      }
    } catch (error) {
      alert('Registration error');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout');
    setUser(null);
    setPrograms([]);
    setFaculty([]);
    setAnnouncements([]);
    setEvents([]);
    setGallery([]);
    setApplications([]);
  };

  const handleCreate = async (endpoint, data) => {
    try {
      const res = await fetch(`/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        fetchAllData();
        setDialogOpen(false);
        setEditingItem(null);
        alert('Created successfully!');
      }
    } catch (error) {
      alert('Error creating item');
    }
  };

  const handleUpdate = async (endpoint, data) => {
    try {
      const res = await fetch(`/api/${endpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        fetchAllData();
        setDialogOpen(false);
        setEditingItem(null);
        alert('Updated successfully!');
      }
    } catch (error) {
      alert('Error updating item');
    }
  };

  const handleDelete = async (endpoint, id) => {
    try {
      const res = await fetch(`/api/${endpoint}?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchAllData();
        alert('Deleted successfully!');
      }
    } catch (error) {
      alert('Error deleting item');
    }
  };

  if (loading) {
    return (
      <div className=\"min-h-screen flex items-center justify-center\">
        <div className=\"text-center\">
          <div className=\"animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4\"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className=\"min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4\">
        <Card className=\"w-full max-w-md\">
          <CardHeader className=\"text-center\">
            <div className=\"flex items-center justify-center mb-4\">
              <GraduationCap className=\"h-12 w-12 text-primary\" />
            </div>
            <CardTitle className=\"text-2xl\">Admin Portal</CardTitle>
            <CardDescription>
              {isRegister ? 'Create your admin account' : 'Sign in to manage the school'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={isRegister ? handleRegister : handleLogin} className=\"space-y-4\">
              {isRegister && (
                <div className=\"space-y-2\">
                  <label className=\"text-sm font-medium\">Full Name</label>
                  <Input 
                    required
                    placeholder=\"John Doe\"
                    value={registerData.name}
                    onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                  />
                </div>
              )}
              <div className=\"space-y-2\">
                <label className=\"text-sm font-medium\">Email</label>
                <Input 
                  required
                  type=\"email\"
                  placeholder=\"admin@school.edu\"
                  value={isRegister ? registerData.email : loginData.email}
                  onChange={(e) => isRegister 
                    ? setRegisterData({...registerData, email: e.target.value})
                    : setLoginData({...loginData, email: e.target.value})
                  }
                />
              </div>
              <div className=\"space-y-2\">
                <label className=\"text-sm font-medium\">Password</label>
                <Input 
                  required
                  type=\"password\"
                  placeholder=\"••••••••\"
                  value={isRegister ? registerData.password : loginData.password}
                  onChange={(e) => isRegister
                    ? setRegisterData({...registerData, password: e.target.value})
                    : setLoginData({...loginData, password: e.target.value})
                  }
                />
              </div>
              <Button type=\"submit\" className=\"w-full\">
                {isRegister ? 'Create Account' : 'Sign In'}
              </Button>
              <Button 
                type=\"button\" 
                variant=\"ghost\" 
                className=\"w-full\"
                onClick={() => setIsRegister(!isRegister)}
              >
                {isRegister ? 'Already have an account? Sign In' : 'Need an account? Register'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className=\"min-h-screen bg-slate-50\">
      {/* Header */}
      <header className=\"bg-white border-b sticky top-0 z-50 shadow-sm\">
        <div className=\"container mx-auto px-4\">
          <div className=\"flex items-center justify-between h-16\">
            <div className=\"flex items-center space-x-2\">
              <GraduationCap className=\"h-8 w-8 text-primary\" />
              <div>
                <h1 className=\"text-xl font-bold\">Admin Dashboard</h1>
                <p className=\"text-xs text-muted-foreground\">Excellence Vocational School</p>
              </div>
            </div>
            <div className=\"flex items-center gap-4\">
              <div className=\"text-right\">
                <p className=\"text-sm font-medium\">{user.name}</p>
                <p className=\"text-xs text-muted-foreground\">{user.email}</p>
              </div>
              <Button variant=\"outline\" size=\"sm\" onClick={handleLogout}>
                <LogOut className=\"h-4 w-4 mr-2\" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className=\"container mx-auto px-4 py-8\">
        <Tabs value={activeTab} onValueChange={setActiveTab} className=\"space-y-6\">
          <TabsList className=\"grid w-full grid-cols-7 lg:w-auto lg:inline-grid\">
            <TabsTrigger value=\"dashboard\">
              <LayoutDashboard className=\"h-4 w-4 mr-2\" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value=\"programs\">
              <BookOpen className=\"h-4 w-4 mr-2\" />
              Programs
            </TabsTrigger>
            <TabsTrigger value=\"faculty\">
              <Users className=\"h-4 w-4 mr-2\" />
              Faculty
            </TabsTrigger>
            <TabsTrigger value=\"announcements\">
              <FileText className=\"h-4 w-4 mr-2\" />
              News
            </TabsTrigger>
            <TabsTrigger value=\"events\">
              <Calendar className=\"h-4 w-4 mr-2\" />
              Events
            </TabsTrigger>
            <TabsTrigger value=\"gallery\">
              <ImageIcon className=\"h-4 w-4 mr-2\" />
              Gallery
            </TabsTrigger>
            <TabsTrigger value=\"applications\">
              <Inbox className=\"h-4 w-4 mr-2\" />
              Applications
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value=\"dashboard\" className=\"space-y-6\">
            <div>
              <h2 className=\"text-2xl font-bold mb-2\">Welcome back, {user.name}!</h2>
              <p className=\"text-muted-foreground\">Here's an overview of your school management system</p>
            </div>
            <div className=\"grid md:grid-cols-4 gap-6\">
              <Card>
                <CardHeader className=\"flex flex-row items-center justify-between pb-2\">
                  <CardTitle className=\"text-sm font-medium\">Total Programs</CardTitle>
                  <BookOpen className=\"h-4 w-4 text-muted-foreground\" />
                </CardHeader>
                <CardContent>
                  <div className=\"text-2xl font-bold\">{stats.programs || 0}</div>
                  <p className=\"text-xs text-muted-foreground mt-1\">Active vocational programs</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className=\"flex flex-row items-center justify-between pb-2\">
                  <CardTitle className=\"text-sm font-medium\">Faculty Members</CardTitle>
                  <Users className=\"h-4 w-4 text-muted-foreground\" />
                </CardHeader>
                <CardContent>
                  <div className=\"text-2xl font-bold\">{stats.faculty || 0}</div>
                  <p className=\"text-xs text-muted-foreground mt-1\">Teaching staff</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className=\"flex flex-row items-center justify-between pb-2\">
                  <CardTitle className=\"text-sm font-medium\">Applications</CardTitle>
                  <Inbox className=\"h-4 w-4 text-muted-foreground\" />
                </CardHeader>
                <CardContent>
                  <div className=\"text-2xl font-bold\">{stats.applications || 0}</div>
                  <p className=\"text-xs text-muted-foreground mt-1\">Student applications</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className=\"flex flex-row items-center justify-between pb-2\">
                  <CardTitle className=\"text-sm font-medium\">Upcoming Events</CardTitle>
                  <Calendar className=\"h-4 w-4 text-muted-foreground\" />
                </CardHeader>
                <CardContent>
                  <div className=\"text-2xl font-bold\">{stats.events || 0}</div>
                  <p className=\"text-xs text-muted-foreground mt-1\">Scheduled events</p>
                </CardContent>
              </Card>
            </div>

            <div className=\"grid md:grid-cols-2 gap-6\">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Applications</CardTitle>
                  <CardDescription>Latest student applications received</CardDescription>
                </CardHeader>
                <CardContent>
                  {applications.slice(0, 5).map((app) => (
                    <div key={app.id} className=\"flex items-center justify-between py-3 border-b last:border-0\">
                      <div>
                        <p className=\"font-medium\">{app.studentName}</p>
                        <p className=\"text-sm text-muted-foreground\">{app.program}</p>
                      </div>
                      <Badge variant={app.status === 'pending' ? 'secondary' : 'default'}>
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                  {applications.length === 0 && (
                    <p className=\"text-center text-muted-foreground py-4\">No applications yet</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common management tasks</CardDescription>
                </CardHeader>
                <CardContent className=\"space-y-2\">
                  <Button onClick={() => setActiveTab('programs')} className=\"w-full justify-start\" variant=\"outline\">
                    <Plus className=\"h-4 w-4 mr-2\" />
                    Add New Program
                  </Button>
                  <Button onClick={() => setActiveTab('faculty')} className=\"w-full justify-start\" variant=\"outline\">
                    <Plus className=\"h-4 w-4 mr-2\" />
                    Add Faculty Member
                  </Button>
                  <Button onClick={() => setActiveTab('announcements')} className=\"w-full justify-start\" variant=\"outline\">
                    <Plus className=\"h-4 w-4 mr-2\" />
                    Create Announcement
                  </Button>
                  <Button onClick={() => setActiveTab('events')} className=\"w-full justify-start\" variant=\"outline\">
                    <Plus className=\"h-4 w-4 mr-2\" />
                    Schedule Event
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Programs Tab */}
          <TabsContent value=\"programs\" className=\"space-y-4\">
            <div className=\"flex items-center justify-between\">
              <div>
                <h2 className=\"text-2xl font-bold\">Programs</h2>
                <p className=\"text-muted-foreground\">Manage vocational programs</p>
              </div>
              <ProgramDialog 
                onSave={(data) => handleCreate('programs', data)}
              />
            </div>
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {programs.map((program) => (
                    <TableRow key={program.id}>
                      <TableCell className=\"font-medium\">{program.title}</TableCell>
                      <TableCell>{program.duration}</TableCell>
                      <TableCell>
                        <Badge variant={program.active ? 'default' : 'secondary'}>
                          {program.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(program.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className=\"flex gap-2\">
                          <ProgramDialog 
                            program={program}
                            onSave={(data) => handleUpdate('programs', data)}
                          />
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant=\"ghost\" size=\"sm\">
                                <Trash2 className=\"h-4 w-4 text-destructive\" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Program?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete('programs', program.id)}>
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Faculty Tab */}
          <TabsContent value=\"faculty\" className=\"space-y-4\">
            <div className=\"flex items-center justify-between\">
              <div>
                <h2 className=\"text-2xl font-bold\">Faculty</h2>
                <p className=\"text-muted-foreground\">Manage faculty members</p>
              </div>
              <FacultyDialog 
                onSave={(data) => handleCreate('faculty', data)}
              />
            </div>
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Designation</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {faculty.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className=\"font-medium\">{member.name}</TableCell>
                      <TableCell>{member.designation}</TableCell>
                      <TableCell>{member.department}</TableCell>
                      <TableCell>{member.experience}</TableCell>
                      <TableCell>
                        <div className=\"flex gap-2\">
                          <FacultyDialog 
                            faculty={member}
                            onSave={(data) => handleUpdate('faculty', data)}
                          />
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant=\"ghost\" size=\"sm\">
                                <Trash2 className=\"h-4 w-4 text-destructive\" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Faculty Member?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDelete('faculty', member.id)}>
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value=\"announcements\" className=\"space-y-4\">
            <div className=\"flex items-center justify-between\">
              <div>
                <h2 className=\"text-2xl font-bold\">Announcements</h2>
                <p className=\"text-muted-foreground\">Manage school announcements</p>
              </div>
              <AnnouncementDialog 
                onSave={(data) => handleCreate('announcements', data)}
              />
            </div>
            <div className=\"grid gap-4\">
              {announcements.map((announcement) => (
                <Card key={announcement.id}>
                  <CardHeader>
                    <div className=\"flex items-start justify-between\">
                      <div className=\"flex-1\">
                        <div className=\"flex items-center gap-2 mb-2\">
                          <CardTitle>{announcement.title}</CardTitle>
                          <Badge variant={announcement.priority === 'high' ? 'destructive' : 'secondary'}>
                            {announcement.priority}
                          </Badge>
                        </div>
                        <CardDescription>{announcement.content}</CardDescription>
                        <p className=\"text-xs text-muted-foreground mt-2\">
                          {new Date(announcement.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className=\"flex gap-2\">
                        <AnnouncementDialog 
                          announcement={announcement}
                          onSave={(data) => handleUpdate('announcements', data)}
                        />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant=\"ghost\" size=\"sm\">
                              <Trash2 className=\"h-4 w-4 text-destructive\" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Announcement?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete('announcements', announcement.id)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value=\"events\" className=\"space-y-4\">
            <div className=\"flex items-center justify-between\">
              <div>
                <h2 className=\"text-2xl font-bold\">Events</h2>
                <p className=\"text-muted-foreground\">Manage school events</p>
              </div>
              <EventDialog 
                onSave={(data) => handleCreate('events', data)}
              />
            </div>
            <div className=\"grid md:grid-cols-2 gap-4\">
              {events.map((event) => (
                <Card key={event.id}>
                  <CardHeader>
                    <div className=\"flex items-start justify-between\">
                      <div className=\"flex-1\">
                        <CardTitle>{event.title}</CardTitle>
                        <CardDescription>{event.description}</CardDescription>
                        <div className=\"flex items-center gap-4 mt-3 text-sm text-muted-foreground\">
                          <div className=\"flex items-center gap-1\">
                            <Calendar className=\"h-4 w-4\" />
                            {new Date(event.date).toLocaleDateString()}
                          </div>
                          <div>{event.location}</div>
                        </div>
                      </div>
                      <div className=\"flex gap-2\">
                        <EventDialog 
                          event={event}
                          onSave={(data) => handleUpdate('events', data)}
                        />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant=\"ghost\" size=\"sm\">
                              <Trash2 className=\"h-4 w-4 text-destructive\" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Event?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete('events', event.id)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value=\"gallery\" className=\"space-y-4\">
            <div className=\"flex items-center justify-between\">
              <div>
                <h2 className=\"text-2xl font-bold\">Gallery</h2>
                <p className=\"text-muted-foreground\">Manage gallery images</p>
              </div>
              <GalleryDialog 
                onSave={(data) => handleCreate('gallery', data)}
              />
            </div>
            <div className=\"grid md:grid-cols-4 gap-4\">
              {gallery.map((item) => (
                <Card key={item.id} className=\"overflow-hidden\">
                  <div className=\"aspect-square relative\">
                    <img src={item.image} alt={item.title} className=\"w-full h-full object-cover\" />
                  </div>
                  <CardHeader className=\"p-4\">
                    <div className=\"flex items-start justify-between\">
                      <CardTitle className=\"text-sm\">{item.title}</CardTitle>
                      <div className=\"flex gap-1\">
                        <GalleryDialog 
                          gallery={item}
                          onSave={(data) => handleUpdate('gallery', data)}
                        />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant=\"ghost\" size=\"sm\">
                              <Trash2 className=\"h-3 w-3 text-destructive\" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Image?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete('gallery', item.id)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value=\"applications\" className=\"space-y-4\">
            <div>
              <h2 className=\"text-2xl font-bold\">Student Applications</h2>
              <p className=\"text-muted-foreground\">Review and manage applications</p>
            </div>
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell className=\"font-medium\">{app.studentName}</TableCell>
                      <TableCell>{app.program}</TableCell>
                      <TableCell>{app.email}</TableCell>
                      <TableCell>{app.phone}</TableCell>
                      <TableCell>
                        <Badge variant={app.status === 'pending' ? 'secondary' : 'default'}>
                          {app.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(app.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <ApplicationDialog application={app} onUpdate={(data) => handleUpdate('applications', data)} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Program Dialog Component
function ProgramDialog({ program, onSave }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(program || {
    title: '',
    description: '',
    duration: '',
    image: '',
    features: [],
    active: true
  });
  const [featureInput, setFeatureInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setOpen(false);
  };

  const addFeature = () => {
    if (featureInput.trim()) {
      setFormData({...formData, features: [...(formData.features || []), featureInput]});
      setFeatureInput('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size=\"sm\">
          {program ? <Pencil className=\"h-4 w-4\" /> : <><Plus className=\"h-4 w-4 mr-2\" />Add Program</>}
        </Button>
      </DialogTrigger>
      <DialogContent className=\"max-w-2xl max-h-[90vh] overflow-y-auto\">
        <DialogHeader>
          <DialogTitle>{program ? 'Edit Program' : 'Add New Program'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div>
            <label className=\"text-sm font-medium\">Title</label>
            <Input required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Description</label>
            <Textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Duration</label>
            <Input required placeholder=\"e.g., 6 months\" value={formData.duration} onChange={(e) => setFormData({...formData, duration: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Image URL (optional)</label>
            <Input placeholder=\"https://...\" value={formData.image || ''} onChange={(e) => setFormData({...formData, image: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Features</label>
            <div className=\"flex gap-2 mb-2\">
              <Input placeholder=\"Add a feature\" value={featureInput} onChange={(e) => setFeatureInput(e.target.value)} />
              <Button type=\"button\" onClick={addFeature}>Add</Button>
            </div>
            <div className=\"space-y-1\">
              {formData.features && formData.features.map((feature, idx) => (
                <div key={idx} className=\"flex items-center gap-2 text-sm\">
                  <span>{feature}</span>
                  <Button type=\"button\" size=\"sm\" variant=\"ghost\" onClick={() => {
                    const newFeatures = formData.features.filter((_, i) => i !== idx);
                    setFormData({...formData, features: newFeatures});
                  }}>×</Button>
                </div>
              ))}
            </div>
          </div>
          <Button type=\"submit\" className=\"w-full\">Save Program</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Faculty Dialog Component
function FacultyDialog({ faculty, onSave }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(faculty || {
    name: '',
    designation: '',
    department: '',
    qualification: '',
    experience: '',
    image: '',
    email: '',
    active: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size=\"sm\">
          {faculty ? <Pencil className=\"h-4 w-4\" /> : <><Plus className=\"h-4 w-4 mr-2\" />Add Faculty</>}
        </Button>
      </DialogTrigger>
      <DialogContent className=\"max-w-2xl\">
        <DialogHeader>
          <DialogTitle>{faculty ? 'Edit Faculty' : 'Add Faculty Member'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div className=\"grid grid-cols-2 gap-4\">
            <div>
              <label className=\"text-sm font-medium\">Name</label>
              <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className=\"text-sm font-medium\">Designation</label>
              <Input required value={formData.designation} onChange={(e) => setFormData({...formData, designation: e.target.value})} />
            </div>
          </div>
          <div className=\"grid grid-cols-2 gap-4\">
            <div>
              <label className=\"text-sm font-medium\">Department</label>
              <Input required value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} />
            </div>
            <div>
              <label className=\"text-sm font-medium\">Experience</label>
              <Input required placeholder=\"e.g., 10 years\" value={formData.experience} onChange={(e) => setFormData({...formData, experience: e.target.value})} />
            </div>
          </div>
          <div>
            <label className=\"text-sm font-medium\">Qualification</label>
            <Input required value={formData.qualification} onChange={(e) => setFormData({...formData, qualification: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Email (optional)</label>
            <Input type=\"email\" value={formData.email || ''} onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Image URL (optional)</label>
            <Input placeholder=\"https://...\" value={formData.image || ''} onChange={(e) => setFormData({...formData, image: e.target.value})} />
          </div>
          <Button type=\"submit\" className=\"w-full\">Save Faculty</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Announcement Dialog
function AnnouncementDialog({ announcement, onSave }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(announcement || {
    title: '',
    content: '',
    category: 'general',
    priority: 'normal',
    active: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size=\"sm\">
          {announcement ? <Pencil className=\"h-4 w-4\" /> : <><Plus className=\"h-4 w-4 mr-2\" />Add Announcement</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{announcement ? 'Edit Announcement' : 'Create Announcement'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div>
            <label className=\"text-sm font-medium\">Title</label>
            <Input required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Content</label>
            <Textarea required value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} rows={4} />
          </div>
          <div className=\"grid grid-cols-2 gap-4\">
            <div>
              <label className=\"text-sm font-medium\">Category</label>
              <Input value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
            </div>
            <div>
              <label className=\"text-sm font-medium\">Priority</label>
              <select className=\"w-full border rounded-md p-2\" value={formData.priority} onChange={(e) => setFormData({...formData, priority: e.target.value})}>
                <option value=\"normal\">Normal</option>
                <option value=\"high\">High</option>
              </select>
            </div>
          </div>
          <Button type=\"submit\" className=\"w-full\">Save Announcement</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Event Dialog
function EventDialog({ event, onSave }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(event || {
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    location: '',
    image: '',
    active: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size=\"sm\">
          {event ? <Pencil className=\"h-4 w-4\" /> : <><Plus className=\"h-4 w-4 mr-2\" />Add Event</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{event ? 'Edit Event' : 'Create Event'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div>
            <label className=\"text-sm font-medium\">Title</label>
            <Input required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Description</label>
            <Textarea required value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
          </div>
          <div className=\"grid grid-cols-2 gap-4\">
            <div>
              <label className=\"text-sm font-medium\">Date</label>
              <Input required type=\"date\" value={formData.date instanceof Date ? formData.date.toISOString().split('T')[0] : formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label className=\"text-sm font-medium\">Location</label>
              <Input required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
            </div>
          </div>
          <div>
            <label className=\"text-sm font-medium\">Image URL (optional)</label>
            <Input placeholder=\"https://...\" value={formData.image || ''} onChange={(e) => setFormData({...formData, image: e.target.value})} />
          </div>
          <Button type=\"submit\" className=\"w-full\">Save Event</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Gallery Dialog
function GalleryDialog({ gallery, onSave }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState(gallery || {
    title: '',
    image: '',
    category: 'general',
    active: true
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size=\"sm\">
          {gallery ? <Pencil className=\"h-4 w-4\" /> : <><Plus className=\"h-4 w-4 mr-2\" />Add Image</>}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{gallery ? 'Edit Image' : 'Add Gallery Image'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className=\"space-y-4\">
          <div>
            <label className=\"text-sm font-medium\">Title</label>
            <Input required value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Image URL</label>
            <Input required placeholder=\"https://...\" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
          </div>
          <div>
            <label className=\"text-sm font-medium\">Category</label>
            <Input value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
          </div>
          <Button type=\"submit\" className=\"w-full\">Save Image</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Application Dialog
function ApplicationDialog({ application, onUpdate }) {
  const [open, setOpen] = useState(false);

  const updateStatus = (status) => {
    onUpdate({ ...application, status });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant=\"outline\" size=\"sm\">View Details</Button>
      </DialogTrigger>
      <DialogContent className=\"max-w-2xl\">
        <DialogHeader>
          <DialogTitle>Application Details</DialogTitle>
        </DialogHeader>
        <div className=\"space-y-4\">
          <div className=\"grid grid-cols-2 gap-4\">
            <div>
              <label className=\"text-sm font-medium text-muted-foreground\">Student Name</label>
              <p className=\"font-medium\">{application.studentName}</p>
            </div>
            <div>
              <label className=\"text-sm font-medium text-muted-foreground\">Program</label>
              <p className=\"font-medium\">{application.program}</p>
            </div>
          </div>
          <div className=\"grid grid-cols-2 gap-4\">
            <div>
              <label className=\"text-sm font-medium text-muted-foreground\">Email</label>
              <p>{application.email}</p>
            </div>
            <div>
              <label className=\"text-sm font-medium text-muted-foreground\">Phone</label>
              <p>{application.phone}</p>
            </div>
          </div>
          <div>
            <label className=\"text-sm font-medium text-muted-foreground\">Address</label>
            <p>{application.address}</p>
          </div>
          <div>
            <label className=\"text-sm font-medium text-muted-foreground\">Education</label>
            <p>{application.education}</p>
          </div>
          {application.message && (
            <div>
              <label className=\"text-sm font-medium text-muted-foreground\">Message</label>
              <p>{application.message}</p>
            </div>
          )}
          <div>
            <label className=\"text-sm font-medium text-muted-foreground mb-2 block\">Update Status</label>
            <div className=\"flex gap-2\">
              <Button onClick={() => updateStatus('pending')} variant=\"outline\" size=\"sm\">Pending</Button>
              <Button onClick={() => updateStatus('approved')} variant=\"default\" size=\"sm\">Approve</Button>
              <Button onClick={() => updateStatus('rejected')} variant=\"destructive\" size=\"sm\">Reject</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
