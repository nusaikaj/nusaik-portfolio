/* Portfolio facts: based on the owner's October 2026 CV. Illustrative dashboard graphics are labeled. */
window.PORTFOLIO = {
  profile: { name:'Nusaik Ahamath', email:'nusaikahamathstr@gmail.com' },
  projects: {
    apiwatch: {
      slug:'apiwatch', short:'APIWatch', title:'APIWatch', subtitle:'Gateway Monitoring Lab', type:'API MONITORING / EXPERIMENTAL ENGINEERING', date:'October 2026',
      description:'A controlled API monitoring experiment using WSO2 API Manager 4.6.0 and a Python demo API. It observes gateway traffic in one-minute windows and compares isolation-based detection with calibrated alerts and guard checks.',
      intro:'Can an API monitoring system distinguish an actual security-related event from ordinary traffic variation? I created a controlled lab to test it — and carefully documented where the model was and was not responsible for alerts.',
      image:'assets/apiwatch-dashboard.webp', imageNote:'ACTUAL SCREENSHOT · LOCAL APIWATCH DASHBOARD', github:'https://github.com/nusaikaj/APIWatch',
      stack:['WSO2 API Manager 4.6.0','Python','Isolation Forest','Metrics','Guard checks'],
      metrics:[['960','Gateway requests','Verified response events across lab cases'],['7','Traffic windows','Controlled 60-second windows'],['4','Incident detections','Attributed to guard checks, not the ML detector']],
      problem:'Monitoring systems often flag changes in activity without enough context. A spike is not automatically an incident, and an incident cannot be explained away with a single anomaly score.',
      approach:'The lab captured gateway events in minute-long windows and compared different approaches: Isolation Forest, calibrated thresholds, and explicit guard checks. Saved alerts were reviewed in a local dashboard, and a subscription blocking/recovery path was verified manually.',
      outcome:'Across the documented experiment, all four incident detections reported by the hybrid came from guard checks. That distinction matters: the project demonstrated monitoring and guard effectiveness, not a claim of successful ML-only incident detection.',
      limitation:'This is a local, controlled 960-request lab. It is not a claim of production-grade detection performance or deployment at scale.',
      steps:[['01','Configure gateway','Run a Python demo API behind WSO2 API Manager 4.6.0 and configure gateway traffic for observation.'],['02','Capture metrics','Collect response information in one-minute traffic windows, including request volumes, latency and status.'],['03','Compare approaches','Compare Isolation Forest, calibrated alerts and guard checks; inspect where detections originate.'],['04','Validate & review','Review saved alerts and verify the 200 → 401/900907 → 200 blocking and recovery sequence.']]
    },
    banking: {
      slug:'banking-etl', short:'Banking ETL', title:'Banking Transaction', subtitle:'ETL Pipeline', type:'DATA ENGINEERING / BUSINESS ANALYTICS', date:'March 2026',
      description:'An end-to-end data pipeline processing 10,000+ banking transaction records through Python and Pandas into MySQL, with a Power BI reporting layer.',
      intro:'Raw transaction files are not yet business insight. This project turns source records into cleaned tables, structured storage and dashboards that surface how activity changes over time.',
      image:'assets/banking-dashboard.webp', imageNote:'CONCEPT DASHBOARD · ILLUSTRATIVE TRANSACTION DATA', github:'https://github.com/nusaikaj/banking-transaction-etl-pipeline',
      stack:['Python','Pandas','MySQL','Power BI','ETL'],
      metrics:[['10K+','Records processed','Source transactions transformed into relational tables'],['5+','Dashboard KPIs','Trends, categories and payment methods'],['18%','Weekend spike','Higher transaction volume observed on weekends']],
      problem:'Transaction files can contain inconsistent formats and difficult-to-query records. Decision-makers need repeatable cleaning, clear KPIs and a useful view of transaction patterns.',
      approach:'I built an extract, transform and load process using Python and Pandas, organized the cleaned records in MySQL, and designed Power BI visualizations for categories, payment methods and trends. Rule-based checks were used to flag suspicious patterns.',
      outcome:'The dashboard analysis surfaced an 18% weekend transaction spike. The documented rule-based checks were estimated to reduce manual review effort by 3–5%; this estimate was not independently measured in a production setting.',
      limitation:'The accompanying portfolio dashboard is an illustrative concept, not a captured Power BI screen. Its extra chart values and transactions are mock data.',
      steps:[['01','Extract','Read raw transaction source files with Python and Pandas.'],['02','Transform','Clean transaction fields, normalize formats and prepare a structured schema.'],['03','Load','Write processed records into MySQL relational tables.'],['04','Visualize','Create Power BI KPI views and flag suspicious patterns using rules.']]
    },
    email: {
      slug:'email-fraud', short:'Email Fraud', title:'Email Fraud', subtitle:'Detection System', type:'MACHINE LEARNING / NLP', date:'April 2025',
      description:'A Flask-based email classification app using Scikit-learn and text preprocessing to predict Fraud/Spam versus Legitimate from a single email.',
      intro:'Suspicious messages often resemble ordinary communication. This project explores a practical NLP workflow that turns raw email text into features a classifier can evaluate.',
      image:'assets/email-fraud-dashboard.webp', imageNote:'CONCEPT DASHBOARD · ILLUSTRATIVE PREDICTION DATA', github:'https://github.com/nusaikaj/Email-Fraud-Detection-System.git',
      stack:['Python','Flask','Scikit-learn','NLP','TF-IDF'],
      metrics:[['94%','Documented accuracy','On the labeled project dataset'],['1K+','Labeled emails','Used in the documented project'],['2','Prediction classes','Fraud/Spam or Legitimate']],
      problem:'Manually reviewing every message is inefficient, and text contains many signals that are not apparent from a subject line alone.',
      approach:'The Flask interface accepts raw email text. The text is preprocessed and vectorized with TF-IDF, then passed to a Scikit-learn classifier to return a class prediction.',
      outcome:'The CV reports 94% classification accuracy on a dataset of more than 1,000 labeled emails. The Flask application supports real-time single-email prediction.',
      limitation:'The interactive lab on this site uses transparent keyword-based heuristics for demonstration. It is not connected to the trained Scikit-learn model and does not generate real model confidence scores.',
      steps:[['01','Submit email','Paste or type a message into the Flask interface.'],['02','Preprocess text','Prepare text using normalization and tokenization.'],['03','Extract features','Convert text to numeric TF-IDF features and classify with Scikit-learn.'],['04','Display verdict','Return a Fraud/Spam or Legitimate prediction in the web app.']]
    },
    voice: {
      slug:'voice-assistant', short:'Voice Assistant', title:'AI Voice', subtitle:'Assistant', type:'PYTHON / SPEECH & AUTOMATION', date:'August 2024',
      description:'A Python voice and text assistant with speech recognition, text-to-speech, web browsing, app launching and folder access.',
      intro:'Voice is an intuitive way to trigger everyday actions. This project turns spoken or typed commands into simple automations across the desktop and browser.',
      image:'assets/voice-dashboard.webp', imageNote:'CONCEPT DASHBOARD · ILLUSTRATIVE VOICE INTERFACE', github:'https://github.com/nusaikaj/ai_hybrid_voice-assistant.git',
      stack:['Python','Speech recognition','Text-to-speech','OS automation','Web browsing'],
      metrics:[['15+','Query types','Supported command intents'],['2','Input modes','Speech and text'],['3','Key capabilities','Browsing, app opening and folder access']],
      problem:'Everyday actions — opening an app, searching the web, finding a folder — can be repetitive when done manually.',
      approach:'The hybrid interface accepts speech or typed text, interprets a supported command, and runs an appropriate browser or system action. Text-to-speech gives a spoken response when appropriate.',
      outcome:'The assistant supports more than 15 query types, including opening applications, accessing folders, and answering basic prompts.',
      limitation:'The browser preview in this portfolio demonstrates the interaction design. Browser security prevents it from launching local desktop applications like the original Python assistant.',
      steps:[['01','Receive command','Capture spoken language through speech recognition or accept typed text.'],['02','Resolve intent','Match the command against supported actions and query types.'],['03','Execute','Open a web page, access a folder or launch a desktop application in the Python program.'],['04','Respond','Show the result and optionally speak a response using text-to-speech.']]
    }
  },
  skills: [
    ['Python','dev','PROGRAMMING','Primary language for data analysis, machine learning and automation.','APIWatch · Banking ETL · Email Fraud · Voice Assistant','python/python-original.svg','python.svg','Py'],
    ['JavaScript','dev','PROGRAMMING','Web scripting, frontend behaviour and interface programming.','Web development toolkit','javascript/javascript-original.svg','js.svg','JS'],
    ['Node.js','dev','PROGRAMMING','JavaScript runtime included in my development toolkit.','Web development toolkit','nodejs/nodejs-original.svg','node-js.svg','Node'],
    ['HTML5','dev','PROGRAMMING','Semantic markup for web application interfaces.','Web development toolkit','html5/html5-original.svg','html5.svg','H5'],
    ['CSS3','dev','PROGRAMMING','Responsive visual design and styling.','Web development toolkit','css3/css3-original.svg','css3-alt.svg','C3'],
    ['Flutter','dev','PROGRAMMING','Cross-platform application development technology in my skill set.','App development toolkit','flutter/flutter-original.svg',null,'Fl'],
    ['Pandas','data','DATA PROCESSING','Cleaning, transforming and exploring data tables.','Banking ETL pipeline','pandas/pandas-original.svg',null,'Pd'],
    ['NumPy','data','NUMERICAL ANALYSIS','Numerical computing and array processing in Python.','Data science toolkit','numpy/numpy-original.svg',null,'Np'],
    ['Power BI','data','BUSINESS INTELLIGENCE','Dashboards, KPIs, trends and visual reporting.','Banking ETL pipeline','powerbi/powerbi-original.svg',null,'BI'],
    ['Tableau','data','VISUALIZATION','Visual analytics and dashboarding tool in my CV skill set.','Visualization toolkit','tableau/tableau-original.svg',null,'Tb'],
    ['Plotly','data','VISUALIZATION','Interactive visualization for data exploration.','Data science toolkit','plotly/plotly-original.svg',null,'Pl'],
    ['Matplotlib','data','VISUALIZATION','Static statistical charts and plots.','Data science toolkit','matplotlib/matplotlib-original.svg',null,'Mp'],
    ['Scikit-learn','ml','MACHINE LEARNING','Model training, classification and evaluation with Python.','Email Fraud Detection','scikitlearn/scikitlearn-original.svg',null,'ML'],
    ['NLP','ml','NATURAL LANGUAGE PROCESSING','Text cleanup, tokenization and TF-IDF feature extraction.','Email Fraud Detection',null,null,'NLP'],
    ['Model evaluation','ml','MODEL VALIDATION','Comparing predictions, performance and experimental limitations.','Email Fraud · APIWatch',null,null,'Eval'],
    ['MySQL','db','DATABASES','Structured relational storage and SQL querying.','Banking ETL pipeline','mysql/mysql-original.svg',null,'DB'],
    ['MongoDB','db','DATABASES','Document database technology in my CV skill set.','Database toolkit','mongodb/mongodb-original.svg',null,'Mg'],
    ['AWS','db','CLOUD TECHNOLOGIES','Cloud data engineering learning and AWS DocumentDB familiarity.','AWS training / database toolkit','amazonwebservices/amazonwebservices-plain-wordmark.svg','aws.svg','AWS']
  ]
};
