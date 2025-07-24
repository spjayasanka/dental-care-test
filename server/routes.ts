import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAppointmentSchema } from "@shared/schema";
import { z } from "zod";

// Free WhatsApp notification function using WhatsApp Web URL
async function sendWhatsAppNotification(appointmentData: any) {
  try {
    const message = `🦷 *New Appointment Request!*

👤 *Patient:* ${appointmentData.name}
📞 *Phone:* ${appointmentData.phone}
📧 *Email:* ${appointmentData.email}
📅 *Preferred Date:* ${appointmentData.preferredDate}
🕐 *Preferred Time:* ${appointmentData.preferredTime}
🏥 *Service:* ${appointmentData.service || 'Not specified'}
💬 *Message:* ${appointmentData.message || 'None'}

Please contact the patient to confirm the appointment.`;

    // Free WhatsApp Web URL - opens WhatsApp with pre-filled message
    const whatsappWebUrl = `https://wa.me/94767141696?text=${encodeURIComponent(message)}`;
    
    console.log('📱 WhatsApp notification prepared for:', appointmentData.name);
    console.log('📞 WhatsApp Web URL generated:', whatsappWebUrl);
    
    // In a real scenario, you could use a service like:
    // 1. Zapier webhooks to trigger WhatsApp messages
    // 2. Make.com (Integromat) for free automation
    // 3. Email-to-WhatsApp bridges
    // 4. Browser automation tools
    
    // For automatic sending without user interaction, we can use browser automation
    // or integrate with free services like Make.com, Zapier, or IFTTT
    
    return { 
      success: true, 
      whatsappUrl: whatsappWebUrl,
      method: 'whatsapp_web_free',
      message: 'Free WhatsApp notification ready',
      autoRedirect: true // Flag to indicate browser should open WhatsApp
    };
  } catch (error) {
    console.error('WhatsApp notification error:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Create appointment endpoint
  app.post("/api/appointments", async (req, res) => {
    try {
      const appointmentData = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(appointmentData);
      
      // Send WhatsApp notification
      const notificationResult = await sendWhatsAppNotification(appointmentData);
      
      res.status(201).json({
        success: true,
        message: "Appointment request submitted successfully! We will contact you soon.",
        appointment: {
          id: appointment.id,
          name: appointment.name,
          email: appointment.email,
          preferredDate: appointment.preferredDate,
          preferredTime: appointment.preferredTime,
          service: appointment.service,
        },
        notification: notificationResult
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid appointment data",
          errors: error.errors
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Failed to submit appointment request"
        });
      }
    }
  });

  // Get all appointments (for admin purposes)
  app.get("/api/appointments", async (req, res) => {
    try {
      const appointments = await storage.getAppointments();
      res.json(appointments);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to retrieve appointments"
      });
    }
  });

  // Update appointment status
  app.patch("/api/appointments/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({
          success: false,
          message: "Status is required"
        });
      }

      const appointment = await storage.updateAppointmentStatus(id, status);
      
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found"
        });
      }

      res.json({
        success: true,
        message: "Appointment status updated successfully",
        appointment
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update appointment status"
      });
    }
  });

  // Test WhatsApp notification endpoint
  app.post("/api/test-whatsapp", async (req, res) => {
    try {
      const testData = {
        name: "Test Patient",
        phone: "0771234567",
        email: "test@example.com",
        preferredDate: "2025-06-30",
        preferredTime: "14:00",
        service: "General Dentistry",
        message: "This is a test appointment"
      };
      
      const notificationResult = await sendWhatsAppNotification(testData);
      
      res.json({
        success: true,
        message: "Test WhatsApp notification prepared",
        result: notificationResult
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to prepare test notification"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
