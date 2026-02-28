import RegistrationForm from '@/components/RegistrationForm';

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-blue-50 via-gray-50 to-white py-8 md:py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto mb-8 md:mb-12 text-center space-y-2 md:space-y-4">
                <h1 className="text-3xl font-black text-gray-900 tracking-tight sm:text-5xl">
                    Patient Intake <span className="text-blue-600">Portal</span>
                </h1>
                <p className="text-base md:text-lg text-gray-500 max-w-lg mx-auto">
                    Secure and real-time registration for your upcoming appointment.
                </p>
            </div>
            <RegistrationForm />
        </div>
    );
}
