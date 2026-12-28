import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Shell } from '@/components/layout/Shell'; 

import Home from '@/pages/home';
import About from '@/pages/about';
import Services from '@/pages/services';
import ServiceDetail from '@/pages/service-detail';
import Projects from '@/pages/projects';
import ProjectDetail from '@/pages/project-detail';
import Properties from '@/pages/properties';
import PropertyDetail from '@/pages/property-detail';
import Gallery from '@/pages/gallery';
import Blogs from '@/pages/blogs';
import BlogDetail from '@/pages/blog-detail';
import Careers from '@/pages/careers';
import Contact from '@/pages/contact';
import GetQuote from '@/pages/get-quote';
import CostCalculator from '@/pages/cost-calculator';
import EmiCalculator from '@/pages/emi-calculator';
import NotFound from '@/pages/not-found';
import ScrollToTop from './components/ui/ScrollToTop';


// Admin
import AdminLogin from '@/pages/admin/login';
import AdminLayout from '@/pages/admin/layout';
import AdminDashboard from '@/pages/admin/dashboard';
import AdminProjects from '@/pages/admin/projects';
import AdminProperties from '@/pages/admin/properties';
import AdminInquiries from '@/pages/admin/inquiries';
import AdminQuotes from '@/pages/admin/quotes';
import AdminBlogs from '@/pages/admin/blogs';
import AdminServices from '@/pages/admin/services';
import AdminTestimonials from '@/pages/admin/testimonials';
import AdminGallery from '@/pages/admin/gallery';
import AdminSettings from '@/pages/admin/settings';
import AdminNotFound from './pages/admin/not-found-404';
import { addProjects } from './pages/admin/addProjects';
import { addProperties } from './pages/admin/addProperties';
import { addBlogs } from './pages/admin/addBlogs';
import { addServices } from './pages/admin/addServices';
import { addTestimonials } from './pages/admin/addTestimonials';
import Testimonials from './pages/Testimonials';
import { SeoResults } from './pages/seo-results';
import { HireFullTimeResource } from './pages/Hire-full-time-resorce';
import { HomeDirect } from './pages/homeDirect';

const queryClient = new QueryClient();


function AdminApp() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/projects" component={AdminProjects} />
        <Route path="/admin/addProjects" component={addProjects} />
        <Route path="/admin/properties" component={AdminProperties} />
        <Route path="/admin/addProperties" component={addProperties} />
        <Route path="/admin/inquiries" component={AdminInquiries} />
        <Route path="/admin/quotes" component={AdminQuotes} />
        <Route path="/admin/blogs" component={AdminBlogs} />
        <Route path="/admin/addBlogs" component={addBlogs} />
        <Route path="/admin/services" component={AdminServices} />
        <Route path="/admin/addServices" component={addServices} />
        <Route path="/admin/testimonials" component={AdminTestimonials} />
        <Route path="/admin/addTestimonials" component={addTestimonials} />
        <Route path="/admin/gallery" component={AdminGallery} />
        <Route path="/admin/settings" component={AdminSettings} />
        <Route component={AdminNotFound} />
      </Switch>
    </AdminLayout>
  );
}

function PublicApp() {
  return (
    <Shell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/services/:slug" component={ServiceDetail} />
        <Route path="/projects" component={Projects} />
        <Route path="/projects/:id" component={ProjectDetail} />
        <Route path="/properties" component={Properties} />
        <Route path="/properties/:id" component={PropertyDetail} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/blogs" component={Blogs} />
        <Route path="/blogs/:slug" component={BlogDetail} />
        <Route path="/careers" component={Careers} />
        <Route path="/contact" component={Contact} />
        <Route path="/get-quote" component={GetQuote} />
        <Route path="/cost-calculator" component={CostCalculator} />
        <Route path="/emi-calculator" component={EmiCalculator} />
        <Route path="/testimonials" component={Testimonials} />
        <Route path="/seo-results" component={SeoResults} />
        <Route path="/hire-full-time-resource" component={HireFullTimeResource} />
        <Route path="/homeDirect" component={HomeDirect} />
        <Route component={NotFound} />
        {/* <Route path="/services/:slug" component={ServiceDetail} /> */}
      </Switch>
    </Shell>
  );
}

// function Router() {
//   return (
//     <Shell>
//       <Switch>
//         <Route path="/" component={Home} />
//         <Route path="/about" component={About} />
//         <Route path="/services" component={Services} />
//         <Route path="/services/:slug" component={ServiceDetail} />
//         <Route path="/projects" component={Projects} />
//         <Route path="/projects/:id" component={ProjectDetail} />
//         <Route path="/properties" component={Properties} />
//         <Route path="/properties/:id" component={PropertyDetail} />
//         <Route path="/gallery" component={Gallery} />
//         <Route path="/blogs" component={Blogs} />
//         <Route path="/blogs/:slug" component={BlogDetail} />
//         <Route path="/careers" component={Careers} />
//         <Route path="/contact" component={Contact} />
//         <Route path="/get-quote" component={GetQuote} />
//         <Route path="/cost-calculator" component={CostCalculator} />
//         <Route path="/emi-calculator" component={EmiCalculator} />
//         <Route component={NotFound} />
//       </Switch>
//     </Shell>
//   );
// }

function Router() {
  return (
    <Switch>
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminApp} />
      <Route path="/admin/:rest*" component={AdminApp} />
      <Route component={PublicApp} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <ScrollToTop/>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

 


 


 
 
