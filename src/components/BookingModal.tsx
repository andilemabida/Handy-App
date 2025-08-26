import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, MapPin } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  provider: {
    id: string
    name: string
    service: string
    hourlyRate: number
    location: string
  }
}

export function BookingModal({ isOpen, onClose, provider }: BookingModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    scheduledDate: "",
    scheduledTime: "",
    estimatedHours: "2"
  })
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to book a service.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const scheduledDateTime = new Date(`${formData.scheduledDate}T${formData.scheduledTime}`)
      const estimatedHours = parseFloat(formData.estimatedHours)
      const totalAmount = provider.hourlyRate * estimatedHours

      // Get category ID
      const { data: categoryData } = await supabase
        .from('service_categories')
        .select('id')
        .eq('name', provider.service)
        .single()

      if (!categoryData) throw new Error("Service category not found")

      // Create booking
      const { error } = await supabase
        .from('bookings')
        .insert({
          customer_id: user.id,
          provider_id: provider.id,
          category_id: categoryData.id,
          title: formData.title,
          description: formData.description,
          location: formData.location,
          scheduled_date: scheduledDateTime.toISOString(),
          estimated_hours: estimatedHours,
          hourly_rate: provider.hourlyRate,
          total_amount: totalAmount
        })

      if (error) throw error

      toast({
        title: "Booking request sent!",
        description: "The service provider will respond to your request soon.",
      })

      onClose()
      setFormData({
        title: "",
        description: "",
        location: "",
        scheduledDate: "",
        scheduledTime: "",
        estimatedHours: "2"
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const totalAmount = provider.hourlyRate * parseFloat(formData.estimatedHours || "0")

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Book {provider.name}</DialogTitle>
          <div className="flex items-center text-sm text-muted-foreground space-x-4">
            <span>{provider.service}</span>
            <span className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {provider.location}
            </span>
            <span>R{provider.hourlyRate}/hour</span>
          </div>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Service Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Weekly house cleaning"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what you need done..."
              required
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Service Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="Full address where service is needed"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="scheduledDate">Date</Label>
              <Input
                id="scheduledDate"
                type="date"
                value={formData.scheduledDate}
                onChange={(e) => setFormData(prev => ({ ...prev, scheduledDate: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="scheduledTime">Time</Label>
              <Input
                id="scheduledTime"
                type="time"
                value={formData.scheduledTime}
                onChange={(e) => setFormData(prev => ({ ...prev, scheduledTime: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estimatedHours">Estimated Hours</Label>
            <Input
              id="estimatedHours"
              type="number"
              step="0.5"
              min="0.5"
              value={formData.estimatedHours}
              onChange={(e) => setFormData(prev => ({ ...prev, estimatedHours: e.target.value }))}
              required
            />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Estimated Total:</span>
              <span className="text-lg font-bold">R{totalAmount.toFixed(2)}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {formData.estimatedHours} hours × R{provider.hourlyRate}/hour
            </p>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Sending Request..." : "Send Booking Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}