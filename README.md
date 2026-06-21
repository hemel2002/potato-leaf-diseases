# BlightSense AI 🥔🍃

BlightSense AI is an advanced potato leaf pathology diagnostics web application. It leverages a custom-trained **VGG-19 Convolutional Neural Network (CNN)** to analyze potato leaf images and instantly diagnose diseases such as **Early Blight** and **Late Blight** with clinical confidence. 

To provide transparency and build trust, the application renders a **Grad-CAM (Gradient-weighted Class Activation Mapping) explainability heatmap**, visually highlighting the exact regions of the leaf that influenced the neural network's diagnosis.

---

## 🚀 Key Features

* **Instant Diagnostics:** Upload or drag-and-drop potato leaf images to classify them as *Healthy*, *Early Blight*, or *Late Blight*.
* **Explainable AI (XAI):** Built-in Grad-CAM visualization projects a heat map directly onto the leaf image, revealing the visual features the model used for classification.
* **Modern Web Interface:** Sleek, fully responsive dashboard built with **Next.js 15**, **Tailwind CSS**, and **Framer Motion** for smooth, premium micro-animations.
* **Flexible Backend Integration:** Configuration panel allowing the user to paste their backend API URL (e.g., an ngrok tunnel pointing to a Jupyter notebook or Kaggle environment).

---

## 🏗️ Architecture & Flow

```mermaid
graph TD
    A[User Uploads Leaf Image] --> B[Next.js Frontend / BlightSense AI]
    B -->|POST request with image| C[ngrok Tunnel]
    C --> D[Backend Server: Python API / Kaggle / Jupyter]
    D -->|Executes VGG-19 Model| E[Model Prediction & Grad-CAM Heatmap Generator]
    E -->|JSON Response prediction, confidence, heatmap image| B
    B --> F[Display Report & Grad-CAM Visualizations]
```

1. **Frontend:** Serves as the interactive UI where farmers, agronomists, or researchers upload leaf photos.
2. **Backend API:** A Python Flask/FastAPI server (runnable locally or on Kaggle/Colab via ngrok) hosts the trained VGG-19 model, predicts the disease class, and computes the Grad-CAM activation map.
3. **Deep Learning Model:** A fine-tuned **VGG-19** model trained on a potato leaf disease dataset.

---

## 📁 Repository Structure

```
.
├── README.md                              # This documentation
├── .gitignore                            # Git ignores for Node.js, TS, and Python
├── package.json                           # Next.js dependencies and scripts
├── potato-disease-detection-vgg19.ipynb  # Jupyter Notebook for VGG-19 model training
├── public/                                # Static vector assets and icons
├── src/
│   └── app/
│       ├── layout.tsx                     # App layout & provider configuration
│       ├── page.tsx                       # Main BlightSense UI (Upload & Diagnostics)
│       └── globals.css                    # Global CSS styling
├── tailwind.config.ts                     # Tailwind theme configurations
└── tsconfig.json                          # TypeScript configurations
```

---

## 🛠️ Getting Started

### 1. Training the Model & Starting the Backend API
The training and backend deployment code is documented in the Jupyter notebook:
1. Open the [potato-disease-detection-vgg19.ipynb](file:///Users/hemal/Downloads/potato%20leave/potato-disease-detection-vgg19.ipynb) notebook in Jupyter Lab, Kaggle, or Google Colab.
2. Run the cells to train the VGG-19 model on the potato leaf dataset.
3. Start the FastAPI/Flask server and start the ngrok tunnel inside the environment.
4. Copy the generated `ngrok-free.dev` tunnel URL.

### 2. Running the Next.js Frontend Locally
To launch the interactive dashboard on your local machine:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```

3. **Open the App:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

4. **Connect the Backend:**
   Paste your ngrok URL into the **Kaggle API URL (Ngrok)** field inside the UI config card to link the web interface to the running model.

---

## 🎨 UI Design System

* **Theme:** Deep space glassmorphism (slate-950 background, dynamic gradient blur blobs, semi-transparent frosted cards).
* **Color Palette:** Curated HSL tailwinds:
  * **Potato Accent:** Amber/Gold hues highlighting key controls.
  * **Emerald:** Healthy states.
  * **Teal/Aqua:** UI highlights.
  * **Rose/Red:** Pathology warnings (Late Blight, connection errors).
* **Animations:** Seamless interactive states and transitions powered by Framer Motion.
