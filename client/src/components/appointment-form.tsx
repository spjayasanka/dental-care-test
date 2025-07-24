import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertAppointmentSchema, type InsertAppointment } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Calendar, Loader2 } from "lucide-react";

const services = [
  { value: "general", label: "General Dentistry" },
  { value: "cosmetic", label: "Cosmetic Dentistry" },
  { value: "implants", label: "Dental Implants" },
  { value: "orthodontics", label: "Orthodontics" },
  { value: "surgery", label: "Oral Surgery" },
  { value: "pediatric", label: "Pediatric Dentistry" },
  { value: "emergency", label: "Emergency Care" }
];

const timeSlots = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" }
];

export default function AppointmentForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertAppointment>({
    resolver: zodResolver(insertAppointmentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
      service: "",
      message: ""
    }
  });

  const appointmentMutation = useMutation({
    mutationFn: async (data: InsertAppointment) => {
      return apiRequest("POST", "/api/appointments", data);
    },
    onSuccess: async (response) => {
      const result = await response.json();
      
      // Handle WhatsApp notification
      if (result.notification && result.notification.success) {
        toast({
          title: "Appointment Requested",
          description: result.message + " WhatsApp notification ready!",
          action: result.notification.whatsappUrl ? (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.open(result.notification.whatsappUrl, '_blank')}
            >
              Open WhatsApp
            </Button>
          ) : undefined,
        });
        
        // Optional: Auto-open WhatsApp in new tab after 2 seconds
        if (result.notification.autoRedirect && result.notification.whatsappUrl) {
          setTimeout(() => {
            window.open(result.notification.whatsappUrl, '_blank');
          }, 2000);
        }
      } else {
        toast({
          title: "Appointment Requested",
          description: result.message,
        });
      }
      
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
    },
    onError: async (error: any) => {
      let message = "Failed to submit appointment request";
      
      if (error.message.includes("400")) {
        try {
          const errorData = await error.response?.json();
          if (errorData.errors && errorData.errors.length > 0) {
            message = errorData.errors[0].message;
          } else {
            message = errorData.message || message;
          }
        } catch {
          message = "Please check your information and try again";
        }
      }
      
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: InsertAppointment) => {
    appointmentMutation.mutate(data);
  };

  // Get tomorrow's date as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <Card className="bg-medical-light">
      <CardContent className="p-8">
        <h3 className="text-2xl font-semibold text-slate-800 mb-6">Book an Appointment</h3>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700 font-medium">Full Name *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Your full name" 
                        {...field}
                        className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700 font-medium">Phone Number *</FormLabel>
                    <FormControl>
                      <Input 
                        type="tel"
                        placeholder="+91 98765 43210" 
                        {...field}
                        className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Email Address *</FormLabel>
                  <FormControl>
                    <Input 
                      type="email"
                      placeholder="your.email@example.com" 
                      {...field}
                      className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="preferredDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700 font-medium">Preferred Date *</FormLabel>
                    <FormControl>
                      <Input 
                        type="date"
                        min={minDate}
                        {...field}
                        className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="preferredTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700 font-medium">Preferred Time *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot.value} value={slot.value}>
                            {slot.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Service Required</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                    <FormControl>
                      <SelectTrigger className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.value} value={service.value}>
                          {service.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Additional Message</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Any specific concerns or questions?" 
                      rows={4}
                      {...field}
                      value={field.value || ""}
                      className="border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-transparent resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button 
              type="submit" 
              disabled={appointmentMutation.isPending}
              className="w-full bg-medical-blue text-white py-4 text-lg hover:bg-blue-700 h-auto"
            >
              {appointmentMutation.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Calendar className="w-5 h-5 mr-2" />
                  Request Appointment
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
