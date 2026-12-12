# ♡ HerWorld

### Your Space. Your Safety. Your Voice.

*A women-focused mobile safety application bringing together personal safety tools, trusted contacts, and digital harassment awareness.*

![React Native](https://img.shields.io/badge/React_Native-D76D91?style=for-the-badge&logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-9B7BB5?style=for-the-badge&logo=expo&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-72A98D?style=for-the-badge&logo=supabase&logoColor=white)
![Safety and Accessibility](https://img.shields.io/badge/Track-Safety_%26_Accessibility-E8B4C8?style=for-the-badge)

---

## ✿ About HerWorld

HerWorld is a mobile application focused on women's safety and digital well-being. It brings together essential safety tools, location awareness, trusted contacts, and digital harassment documentation in one accessible space.

The idea is simple: create a supportive digital space where users can record incidents, access safety features, and become more aware of recurring patterns of online harassment.

**Project Track:** Safety & Accessibility

---

## ♡ Features

| Feature | Description |
|---|---|
| ♡ SOS Demo | Records a safety alert with available location information. |
| ✿ Shake Detection | Detects a shaking gesture and asks for confirmation before recording a demo alert. |
| ♡ Trusted Contacts | Save and manage trusted contacts. |
| ✿ Location Awareness | Access device location with user permission. |
| ♡ Alert History | Review previously recorded safety alerts. |
| ✿ Authentication | Register, log in, and manage an account. |

---

## ✧ HerWorld SENSE

HerWorld SENSE is a dedicated section focused on discreet support and online harassment awareness.

| Component | Description |
|---|---|
| **♡ Silent Signal** | Choose a discreet support message and record a signal event with available location information. |
| **✿ Pattern Recognition** | Document online harassment incidents with descriptions and screenshot attachments. |
| **♡ Pattern Analysis** | Explore similarities between recorded incidents using text-based analysis. |

---

## ✿ Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and device testing |
| JavaScript | Application logic |
| Supabase | Authentication, database, and storage |
| React Navigation | Screen navigation |
| Expo Location | Location access |
| Expo Sensors | Shake detection |
| React Native Maps | Map display |
| Expo Image Picker | Screenshot selection |
| AsyncStorage | Local session storage |

---

## ♡ Application Preview

Screenshots will be added here.

Create a `screenshots` folder in the project root and add your app screenshots.

Suggested screenshots:

- Dashboard
- HerWorld SENSE
- Silent Signal
- Pattern Recognition

---


## ♡ Project Structure

```text
HerWorld/
│
├── assets/
├── lib/
│   └── supabase.js
│
├── screens/
│   ├── WelcomeScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── DashboardScreen.js
│   ├── ContactsScreen.js
│   ├── LocationScreen.js
│   ├── AlertHistoryScreen.js
│   ├── SafetyTipsScreen.js
│   ├── HerWorldSenseScreen.js
│   ├── SilentSignalScreen.js
│   ├── PatternRecognitionScreen.js
│   └── PatternAnalysisScreen.js
│
├── App.js
├── app.json
├── package.json
└── README.md
```

---

## ✿ Privacy & Security

- Supabase credentials are configured through environment variables.
- Database access is protected through Row Level Security policies.
- Location access depends on device permissions.
- Incident screenshots are stored in a private storage bucket.

---

## ♡ Prototype Limitations

HerWorld is currently a prototype.

- SOS and Silent Signal events are recorded as demo events; they do not contact emergency services.
- SMS, WhatsApp, and other external message delivery are not implemented.
- Map movement is simulated; continuous live tracking is not provided.
- Pattern Analysis uses text-based similarity techniques, not a trained machine-learning model.

**HerWorld is not a replacement for emergency services.**

---

## ✧ Acknowledgements

Built with open-source technologies and development tools:

React Native · Expo · Supabase · React Navigation · Expo Location · Expo Sensors · React Native Maps · Expo Image Picker · AsyncStorage

---

<div align="center">

**Made with ♡ for a safer digital world.**

*HerWorld — Your Space. Your Safety. Your Voice.*

</div>