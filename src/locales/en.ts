export default {
  navbar: {
    title: 'Agentic SQL',
    features: 'Features',
    product: 'Product',
    contact: 'Contact',
    launchApp: 'Launch App',
    settings: 'Settings',
    connection: {
      status: 'Connected to {{database}}',
      configure: 'Please configure your database settings to start querying'
    },
    theme: {
      system: 'System Theme',
      dark: 'Dark Theme',
      light: 'Light Theme'
    }
  },
  chat: {
    placeholder: {
      default: "Enter your query or question...",
      noDb: "Configure database settings first"
    },
    messages: {
      configureDb: "Please configure your database settings first",
      startPrompt: "Start by entering a database query or question",
      errorDb: "Please configure your database settings before running queries.",
      errorGeneric: "Sorry, there was an error executing your query.",
      welcomeResponse:"Here are the results of your query:"
    },
    buttons: {
      send: "Send",
      running: "Running...",
      suggestions: "Show Suggestions"
    },
    errors: {
      dbNotConfigured: "Database not configured",
      unknown: "Unknown error"
    },
    message: {
      roles: {
        user: 'You',
        assistant: 'Assistant'
      },
      audio: {
        listen: 'Listen',
        stop: 'Stop',
        loading: 'Loading...'
      },
      query: {
        naturalReply: 'Natural Reply',
        querySteps: 'Query Steps',
        optimizationNotes: 'Optimization Notes',
        queryDescription: 'Query Description',
        sqlQuery: 'SQL Query',
        copy: {
          button: 'Copy SQL',
          copied: 'Copied!'
        },
        metadata: {
          tablesUsed: 'Tables Used',
          columnsUsed: 'Columns Used'
        },
        download: 'Download CSV',
        error: 'Error: {{message}}'
      }
    }
  },
  landing: {
    hero: {
      title: "Talk to Your Database",
      subtitle: "Like a Human",
      description: "Transform your database interactions with natural language queries. Get insights faster, easier, and more intuitively than ever before.",
      tryNow: "Try It Now",
      learnMore: "Learn More"
    },
    features: {
      title: "Why Choose Agentic SQL?",
      naturalLanguage: {
        title: "Natural Language Queries",
        description: "Ask questions in plain English and get your answers instantly. No SQL knowledge required."
      },
      smartAnalysis: {
        title: "Smart Data Analysis",
        description: "Get intelligent insights and visualizations from your data automatically."
      },
      teamFriendly: {
        title: "Team Friendly",
        description: "Perfect for teams of all technical levels. Democratize data access in your organization."
      }
    },
    product: {
      title: "Powerful Features for Data Analysis",
      visualInsights: {
        title: "Instant Visual Insights",
        description: "Automatically generate charts and graphs from your query results."
      },
      optimization: {
        title: "Query Optimization",
        description: "AI-powered query optimization for faster results."
      },
      export: {
        title: "Export & Share",
        description: "Export results in multiple formats and share insights with your team."
      },
      demo: "Product Demo Video"
    },
    contact: {
      title: "Get in Touch",
      description: "Have questions about Agentic SQL? We're here to help! Reach out to our team."
    },
    footer: {
      copyright: "© {{year}} AgenticSQL. All rights reserved."
    }
  },
  database: {
    explorer: {
      title: "Database Explorer",
      connection: {
        postgresql: "PostgreSQL Connection",
        mysql: "MySQL Connection"
      },
      tables: {
        title: "DB Tables",
        loading: "Loading tables...",
        empty: "No tables found",
        count: "({{count}})"
      }
    }
  },
  visualization: {
    errors: {
      noData: "Sorry no relevant data found for visualization",
      invalidFormat: "Unable to visualize data: Invalid or unsupported data format"
    },
    messages: {
      noNumericData: "No numeric data available for visualization"
    },
    analysis: {
      title: "{{field}} Analysis"
    }
  },
  loading: {
    status: "Assistant • Processing",
    message: "Please wait a few seconds"
  },
  settings: {
    title: "Settings",
    database: {
      defaultDb: {
        label: "Use Default PostgreSQL Database",
        name: "Database Name",
        uri: "Connection URI"
      },
      mysql: {
        label: "MySQL Connection Details",
        username: "Username",
        password: "Password",
        host: "Host",
        port: "Port",
        database: "Database Name"
      },
      connection: {
        test: "Test Connection",
        testing: "Testing...",
        success: "Connection successful!",
        error: "Connection failed: {{message}}"
      }
    },
    actions: {
      cancel: "Cancel",
      save: "Save Changes"
    }
  },
  sampleQueries: {
    error: "Failed to load sample queries: {{message}}",
    loading: "Loading sample queries...",
    title: "Sample queries to get started:"
  }
};