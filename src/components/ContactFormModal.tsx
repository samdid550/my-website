import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

interface ContactFormModalProps {
  trigger: React.ReactNode;
}

const ContactFormModal = ({ trigger }: ContactFormModalProps) => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    schoolName: "",
    message: "",
  });

  const labels = {
    en: {
      title: "Request a Demo",
      description: "Fill out the form and our team will contact you shortly.",
      submit: "Submit Request",
      submitting: "Submitting...",
      success: "Thank you! We’ll be in touch shortly.",
      error: "Submission failed. Please try again.",
    },
    es: {
      title: "Solicitar una Demo",
      description: "Completa el formulario y te contactaremos pronto.",
      submit: "Enviar Solicitud",
      submitting: "Enviando...",
      success: "¡Gracias! Te contactaremos pronto.",
      error: "Error al enviar. Inténtalo de nuevo.",
    },
  };

  const t = labels[language];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xgovolvg", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error();

      toast({ title: t.success });
      setFormData({
        name: "",
        email: "",
        phone: "",
        schoolName: "",
        message: "",
      });
      setOpen(false);
    } catch {
      toast({ title: t.error, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input name="name" required onChange={handleChange} />
          </div>

          <div>
            <Label>Email</Label>
            <Input type="email" name="email" required onChange={handleChange} />
          </div>

          <div>
            <Label>Phone</Label>
            <Input name="phone" required onChange={handleChange} />
          </div>

          <div>
            <Label>School / Institution</Label>
            <Input name="schoolName" required onChange={handleChange} />
          </div>

          <div>
            <Label>Message</Label>
            <Textarea name="message" onChange={handleChange} />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? t.submitting : t.submit}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactFormModal;