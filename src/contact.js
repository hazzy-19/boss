
// Contact information
export const contactInfo = {
    phone: '+254757611486',
    email: 'peteronchoke62@gmail.com',
    whatsapp: '254757611486', // without the +
    address: 'Miami, Florida, USA',
    hours: {
        weekdays: '10am - 8pm',
        saturday: '10am - 9pm',
        sunday: '12pm - 6pm'
    }
};


export const handlePhoneClick = (phoneNumber = contactInfo.phone) => {
    console.log('User clicked to call:', phoneNumber);

   // add the backend part to idk if it works or not
    window.location.href = `tel:${phoneNumber}`;

};


export const handleEmailClick = (email = contactInfo.email) => {
    console.log('User clicked to email:', email);
    window.location.href = `mailto:${email}`;

    //bakend stuff here!
};

export const copyPhoneToClipboard = async (phoneNumber = contactInfo.phone) => {
    try {
        await navigator.clipboard.writeText(phoneNumber);
        alert('Phone number copied to clipboard!');
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
};


export const copyEmailToClipboard = async (email = contactInfo.email) => {
    try {
        await navigator.clipboard.writeText(email);
        alert('Email copied to clipboard!');
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
};


export const openWhatsApp = (phoneNumber = contactInfo.whatsapp, message = '') => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phoneNumber}${message ? `?text=${encodedMessage}` : ''}`;
    window.open(url, '_blank');

    console.log('Opening WhatsApp for:', phoneNumber);
};


export const handleContactWithOptions = (phoneNumber = contactInfo.phone) => {
    const choice = window.confirm('Click OK to call, or Cancel to message on WhatsApp');

    if (choice) {
        window.location.href = `tel:${phoneNumber}`;
    } else {
        openWhatsApp(contactInfo.whatsapp, 'Hi! I would like to inquire about getting a tattoo.');
    }
};


export const handleFormSubmit = async (e, formData) => {
    e.preventDefault();

    console.log('Form submitted:', formData);

    // Add your form submission logic here
    // Example: send to backend API, email service, etc.

    try {
        // Placeholder for actual submission logic
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     body: JSON.stringify(formData)
        // });

        (setTimeout(
            () => {
                alert("Submitted Successfully")
            }, 10000
        ));

        return true;
    } catch (error) {
        console.error('Form submission error:', error);
        alert('Failed to send message. Please try again.');
        return false;
    }
};