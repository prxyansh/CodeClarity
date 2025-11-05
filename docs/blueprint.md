# **App Name**: CodeClarity

## Core Features:

- C Source Code Parsing: Parse C source code using libclang to generate an abstract syntax tree (AST).
- Token Classification: Traverse the AST and classify each token as either an operator or an operand based on predefined rules. Must follow the Standardized Rule Book for Halstead Metric Calculation in ANSI C
- Halstead Metrics Calculation: Calculate the Halstead metrics based on the counts of operators and operands, strictly adhering to the formulas provided. Following the Standardized Rule Book for Halstead Metric Calculation in ANSI C
- Complexity Reporting: Generate a comprehensive report that includes file-level, function-level, and project-level complexity metrics.
- Visual Summarization: Provide visual summaries of the complexity metrics using graphs and charts to aid interpretation and highlight problem areas. Use plot.ly

## Style Guidelines:

- Primary color: Deep purple (#673AB7) for a professional and sophisticated look, conveying stability and intelligence.
- Background color: Light gray (#F5F5F5) to ensure readability and a clean, modern interface. A near-white provides ample contrast and is easy on the eyes for extended use.
- Accent color: Teal (#009688) to highlight important metrics and interactive elements, providing a contrasting vibrant touch.
- Body font: 'Inter', a grotesque-style sans-serif suitable for the extended blocks of text to display complexity report details. Headline font: 'Space Grotesk' sans-serif, suited for drawing the eye to titles. For code snippets, 'Source Code Pro'.
- Divide the application into distinct sections for input, metric display, and visualization.
- Ensure all interactive components are intuitive and easily accessible.
- Use subtle transitions when switching between views or generating new reports. Also subtle animation of charts when updated. Apply modern designs and iPhone/iOS/Apple-like blur and general animations for an attractive look.