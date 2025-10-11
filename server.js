const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint to update website content
app.post('/api/update-content', (req, res) => {
    try {
        const { section, content } = req.body;
        
        // Read current HTML file
        let htmlContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        
        // Update specific section (this is a simplified example)
        // In a real implementation, you'd have more sophisticated content management
        const updatedContent = htmlContent.replace(
            new RegExp(`<!-- ${section} -->[\\s\\S]*?<!-- /${section} -->`),
            `<!-- ${section} -->\n${content}\n<!-- /${section} -->`
        );
        
        // Write updated content back to file
        fs.writeFileSync(path.join(__dirname, 'index.html'), updatedContent);
        
        res.json({ success: true, message: 'Content updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating content' });
    }
});

// API endpoint to get current content
app.get('/api/content', (req, res) => {
    try {
        const htmlContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        res.json({ content: htmlContent });
    } catch (error) {
        res.status(500).json({ error: 'Error reading content' });
    }
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with CRM
    
    console.log('New contact form submission:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    
    res.json({ success: true, message: 'Message received successfully!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});