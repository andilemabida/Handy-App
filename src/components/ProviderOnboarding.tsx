import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"

const serviceCategories = [
  "House Cleaning",
  "Handyman",
  "Gardening", 
  "Electrical",
  "Plumbing",
  "Painting",
  "Beauty & Wellness",
  "Pet Care"
]

const provinces = {
  "Gauteng": ["Johannesburg", "Pretoria", "Sandton", "Midrand"],
  "Western Cape": ["Cape Town", "Stellenbosch", "Paarl", "George"],
  "KwaZulu-Natal": ["Durban", "Pietermaritzburg", "Newcastle", "Richards Bay"],
  "Eastern Cape": ["Port Elizabeth", "East London", "Grahamstown", "Queenstown"],
  "Free State": ["Bloemfontein", "Welkom", "Kroonstad", "Bethlehem"],
  "Limpopo": ["Polokwane", "Tzaneen", "Thohoyandou", "Giyani"],
  "Mpumalanga": ["Nelspruit", "Witbank", "Secunda", "Standerton"],
  "North West": ["Rustenburg", "Potchefstroom", "Klerksdorp", "Mahikeng"],
  "Northern Cape": ["Kimberley", "Upington", "Kuruman", "Springbok"]
}

interface ProviderOnboardingProps {
  onComplete: () => void
}

export function ProviderOnboarding({ onComplete }: ProviderOnboardingProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    businessName: "",
    description: "",
    hourlyRate: "",
    experienceYears: "",
    responseTime: "2 hours",
    phone: "",
    province: "",
    city: "",
    selectedServices: [] as string[],
    skills: {} as Record<string, string[]>
  })
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()
  const { toast } = useToast()

  const handleServiceToggle = (service: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        selectedServices: [...prev.selectedServices, service],
        skills: { ...prev.skills, [service]: [] }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        selectedServices: prev.selectedServices.filter(s => s !== service),
        skills: { ...prev.skills, [service]: undefined }
      }))
    }
  }

  const handleSkillsChange = (service: string, skills: string) => {
    const skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean)
    setFormData(prev => ({
      ...prev,
      skills: { ...prev.skills, [service]: skillsArray }
    }))
  }

  const handleSubmit = async () => {
    if (!user) return
    
    setIsLoading(true)
    try {
      // Update profile
      const { error: profileError } = await supabase
        .from('profiles')
        .update({
          user_type: 'provider',
          phone: formData.phone,
          province: formData.province,
          city: formData.city,
          location: `${formData.city}, ${formData.province}`
        })
        .eq('id', user.id)

      if (profileError) throw profileError

      // Create service provider profile
      const { data: providerData, error: providerError } = await supabase
        .from('service_providers')
        .insert({
          user_id: user.id,
          business_name: formData.businessName,
          description: formData.description,
          hourly_rate: parseFloat(formData.hourlyRate),
          response_time: formData.responseTime,
          experience_years: parseInt(formData.experienceYears)
        })
        .select()
        .single()

      if (providerError) throw providerError

      // Add provider services
      for (const serviceName of formData.selectedServices) {
        const { data: categoryData } = await supabase
          .from('service_categories')
          .select('id')
          .eq('name', serviceName)
          .single()

        if (categoryData) {
          await supabase
            .from('provider_services')
            .insert({
              provider_id: providerData.id,
              category_id: categoryData.id,
              skills: formData.skills[serviceName] || []
            })
        }
      }

      toast({
        title: "Provider profile created!",
        description: "You can now start receiving booking requests.",
      })

      onComplete()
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

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle>Become a Service Provider</CardTitle>
          <div className="flex space-x-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-full rounded ${
                  s <= step ? 'bg-primary' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Basic Information</h3>
              
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                  placeholder="Your business or professional name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Tell customers about your services and experience"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="hourlyRate">Hourly Rate (R)</Label>
                  <Input
                    id="hourlyRate"
                    type="number"
                    value={formData.hourlyRate}
                    onChange={(e) => setFormData(prev => ({ ...prev, hourlyRate: e.target.value }))}
                    placeholder="85"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="experienceYears">Years of Experience</Label>
                  <Input
                    id="experienceYears"
                    type="number"
                    value={formData.experienceYears}
                    onChange={(e) => setFormData(prev => ({ ...prev, experienceYears: e.target.value }))}
                    placeholder="5"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+27 11 123 4567"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Location & Availability</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Province</Label>
                  <Select
                    value={formData.province}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, province: value, city: "" }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select province" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(provinces).map((province) => (
                        <SelectItem key={province} value={province}>
                          {province}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>City</Label>
                  <Select
                    value={formData.city}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, city: value }))}
                    disabled={!formData.province}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.province && provinces[formData.province as keyof typeof provinces]?.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Response Time</Label>
                <Select
                  value={formData.responseTime}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, responseTime: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2 min">Within 2 minutes</SelectItem>
                    <SelectItem value="15 min">Within 15 minutes</SelectItem>
                    <SelectItem value="30 min">Within 30 minutes</SelectItem>
                    <SelectItem value="2 hours">Within 2 hours</SelectItem>
                    <SelectItem value="1 day">Within 1 day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Services & Skills</h3>
              
              <div className="space-y-4">
                {serviceCategories.map((service) => (
                  <div key={service} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id={service}
                        checked={formData.selectedServices.includes(service)}
                        onCheckedChange={(checked) => handleServiceToggle(service, checked as boolean)}
                      />
                      <Label htmlFor={service}>{service}</Label>
                    </div>
                    
                    {formData.selectedServices.includes(service) && (
                      <Input
                        placeholder={`Enter your ${service.toLowerCase()} skills (comma separated)`}
                        value={formData.skills[service]?.join(', ') || ''}
                        onChange={(e) => handleSkillsChange(service, e.target.value)}
                        className="ml-6"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Previous
              </Button>
            )}
            
            <div className="ml-auto">
              {step < 3 ? (
                <Button 
                  onClick={() => setStep(step + 1)}
                  disabled={step === 1 && (!formData.businessName || !formData.description)}
                >
                  Next
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={isLoading || formData.selectedServices.length === 0}
                >
                  {isLoading ? "Creating Profile..." : "Complete Setup"}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}