'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Users, Calendar, BookOpen, Mail, Phone, MapPin, Award, Target, Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [programs, setPrograms] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    phone: '',
    program: '',
    address: '',
    education: '',
    message: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [progRes, facRes, annRes, evtRes, galRes] = await Promise.all([
        fetch('/api/public/programs'),
        fetch('/api/public/faculty'),
        fetch('/api/public/announcements'),
        fetch('/api/public/events'),
        fetch('/api/public/gallery')
      ]);

      if (progRes.ok) setPrograms(await progRes.json());
      if (facRes.ok) setFaculty(await facRes.json());
      if (annRes.ok) setAnnouncements(await annRes.json());
      if (evtRes.ok) setEvents(await evtRes.json());
      if (galRes.ok) setGallery(await galRes.json());
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('Application submitted successfully!');
        setFormData({
          studentName: '',
          email: '',
          phone: '',
          program: '',
          address: '',
          education: '',
          message: ''
        });
      }
    } catch (error) {
      alert('Error submitting application');
    }
  };

  const scrollToSection = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Excellence Vocational School
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('home')} className="text-sm font-medium hover:text-primary transition">
                Home
              </button>
              <button onClick={() => scrollToSection('programs')} className="text-sm font-medium hover:text-primary transition">
                Programs
              </button>
              <button onClick={() => scrollToSection('faculty')} className="text-sm font-medium hover:text-primary transition">
                Faculty
              </button>
              <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-primary transition">
                About
              </button>
              <button onClick={() => scrollToSection('admissions')} className="text-sm font-medium hover:text-primary transition">
                Admissions
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-sm font-medium hover:text-primary transition">
                Contact
              </button>
              <Button onClick={() => scrollToSection('admissions')} size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600">
                Apply Now
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 opacity-70"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                ✨ Empowering Future Professionals
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Build Your Career with
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Excellence</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join our vocational programs and gain practical skills, industry certifications, and hands-on experience that prepare you for success in today's competitive job market.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => scrollToSection('programs')} size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Explore Programs <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button onClick={() => scrollToSection('admissions')} size="lg" variant="outline">
                  Apply Today
                </Button>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Students Enrolled</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">95%</div>
                  <div className="text-sm text-muted-foreground">Job Placement</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">Industry Partners</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522134939204-9b9957145632?w=800" 
                  alt="Students in classroom"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements Banner */}
      {announcements.length > 0 && (
        <section className="py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-2 text-sm">
              <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">Latest</Badge>
              <span className="font-medium">{announcements[0].title}</span>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Why Choose Us</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Your Success is Our Mission</h2>
            <p className="text-muted-foreground">We provide comprehensive vocational training with modern facilities and experienced faculty</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Industry-Aligned Curriculum</CardTitle>
                <CardDescription>
                  Our programs are designed in collaboration with industry leaders to ensure you learn relevant, in-demand skills.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-2 hover:border-primary transition hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle>Hands-On Training</CardTitle>
                <CardDescription>
                  Get practical experience with state-of-the-art equipment and real-world projects that prepare you for the workplace.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-2 hover:border-primary transition hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Career Support</CardTitle>
                <CardDescription>
                  From resume building to job placement assistance, we support you every step of your career journey.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Programs</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Explore Our Programs</h2>
            <p className="text-muted-foreground">Choose from our wide range of vocational programs designed for your success</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <Card key={program.id} className="overflow-hidden hover:shadow-xl transition group">
                {program.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={program.image} 
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {program.title}
                    <Badge variant="secondary">{program.duration}</Badge>
                  </CardTitle>
                  <CardDescription className="line-clamp-3">{program.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {program.features && program.features.length > 0 && (
                    <ul className="space-y-2">
                      {program.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button className="w-full mt-4" variant="outline">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {programs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>Programs will be available soon</p>
            </div>
          )}
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Faculty</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Meet Our Expert Faculty</h2>
            <p className="text-muted-foreground">Learn from industry professionals with years of experience</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {faculty.map((member) => (
              <Card key={member.id} className="text-center hover:shadow-lg transition">
                <CardHeader>
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    {member.image ? (
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full rounded-full object-cover border-4 border-blue-100"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription>{member.designation}</CardDescription>
                </CardHeader>
                <CardContent className="text-sm space-y-1">
                  <p className="text-muted-foreground">{member.department}</p>
                  <p className="text-xs text-muted-foreground">{member.qualification}</p>
                  <Badge variant="secondary" className="mt-2">{member.experience}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
          {faculty.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>Faculty profiles will be available soon</p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-700">About Us</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">Building Careers, Transforming Lives</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Excellence Vocational School has been a leader in vocational education for over two decades. We are committed to providing high-quality, practical training that prepares students for successful careers in their chosen fields.
                </p>
                <p>
                  Our state-of-the-art facilities, experienced faculty, and strong industry partnerships ensure that our students receive the best education and training available. We take pride in our high job placement rates and the success of our graduates.
                </p>
                <p>
                  Whether you're looking to start a new career, upgrade your skills, or pursue your passion, Excellence Vocational School is here to support you every step of the way.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">20+</div>
                  <div className="text-sm text-muted-foreground">Years of Excellence</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">5000+</div>
                  <div className="text-sm text-muted-foreground">Graduates</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1597058557804-95ac4ee36e66?w=400" 
                alt="Student" 
                className="rounded-xl shadow-lg w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1690356107685-3725367f6f3f?w=400" 
                alt="Training" 
                className="rounded-xl shadow-lg w-full h-64 object-cover mt-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1616674202799-054e7c831378?w=400" 
                alt="Classroom" 
                className="rounded-xl shadow-lg w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1759757548364-0edce6779baa?w=400" 
                alt="Workshop" 
                className="rounded-xl shadow-lg w-full h-64 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Events & Gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="events" className="w-full">
            <div className="text-center mb-8">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="events">Upcoming Events</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="events">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <Card key={event.id} className="hover:shadow-lg transition">
                    {event.image && (
                      <div className="relative h-48 overflow-hidden rounded-t-lg">
                        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <Calendar className="h-5 w-5 text-primary flex-shrink-0" />
                      </div>
                      <CardDescription>{event.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {new Date(event.date).toLocaleDateString("id-ID")}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {event.location}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {events.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>No upcoming events at the moment</p>
                </div>
              )}
            </TabsContent>
            <TabsContent value="gallery">
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((item) => (
                  <div key={item.id} className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <p className="text-white font-medium text-center px-4">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
              {gallery.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Award className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Gallery images will be available soon</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-blue-100 text-blue-700">Admissions</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Apply Now</h2>
              <p className="text-muted-foreground">Start your journey to a successful career today</p>
            </div>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>Application Form</CardTitle>
                <CardDescription>Fill out the form below and we'll get back to you soon</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name *</label>
                      <Input 
                        required
                        placeholder="John Doe"
                        value={formData.studentName}
                        onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email *</label>
                      <Input 
                        required
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Phone *</label>
                      <Input 
                        required
                        placeholder="+1234567890"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Program of Interest *</label>
                      <Input 
                        required
                        placeholder="e.g., Electrical Engineering"
                        value={formData.program}
                        onChange={(e) => setFormData({...formData, program: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Address *</label>
                    <Input 
                      required
                      placeholder="Your full address"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Educational Background *</label>
                    <Input 
                      required
                      placeholder="e.g., High School Graduate"
                      value={formData.education}
                      onChange={(e) => setFormData({...formData, education: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Additional Message</label>
                    <Textarea 
                      placeholder="Tell us why you want to join..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={4}
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600">
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Contact Us</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Get in Touch</h2>
            <p className="text-muted-foreground">Have questions? We're here to help!</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Email</CardTitle>
                <CardDescription>info@excellencevoc.edu</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle className="text-lg">Phone</CardTitle>
                <CardDescription>+1 (555) 123-4567</CardDescription>
              </CardHeader>
            </Card>
            <Card className="text-center hover:shadow-lg transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Address</CardTitle>
                <CardDescription>123 Education St, City, State 12345</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-6 w-6" />
                <span className="font-bold">Excellence Vocational School</span>
              </div>
              <p className="text-sm text-slate-400">Empowering students with practical skills for successful careers.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><button onClick={() => scrollToSection('programs')} className="hover:text-white transition">Programs</button></li>
                <li><button onClick={() => scrollToSection('faculty')} className="hover:text-white transition">Faculty</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition">About</button></li>
                <li><button onClick={() => scrollToSection('admissions')} className="hover:text-white transition">Admissions</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="/admin" className="hover:text-white transition">Admin Portal</a></li>
                <li><button className="hover:text-white transition">Student Portal</button></li>
                <li><button className="hover:text-white transition">Career Services</button></li>
                <li><button className="hover:text-white transition">Alumni Network</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <p className="text-sm text-slate-400 mb-2">Follow us on social media for updates and news.</p>
              <div className="flex gap-3">
                <Button size="sm" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">FB</Button>
                <Button size="sm" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">TW</Button>
                <Button size="sm" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white">IG</Button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 Excellence Vocational School. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
