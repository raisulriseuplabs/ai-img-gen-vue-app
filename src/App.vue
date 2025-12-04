<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
  >
    <!-- Header Section -->
    <header
      class="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-16 px-4"
    >
      <div class="absolute inset-0 bg-black opacity-10"></div>
      <div class="relative z-10 text-center">
        <div class="mb-4">
          <div class="inline-flex items-center space-x-2">
            <div
              class="w-8 h-8 bg-white rounded-lg flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-indigo-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </div>
            <h1 class="text-4xl font-bold text-white">AI Design Studio</h1>
          </div>
        </div>
        <p class="text-xl text-white/90 max-w-2xl mx-auto">
          Create stunning designs with AI-powered generation. Transform your
          ideas into beautiful visuals.
        </p>
      </div>
      <!-- Decorative elements -->
      <div
        class="absolute top-0 left-0 w-72 h-72 bg-white opacity-10 rounded-full -translate-x-32 -translate-y-32"
      ></div>
      <div
        class="absolute bottom-0 right-0 w-72 h-72 bg-white opacity-10 rounded-full translate-x-32 translate-y-32"
      ></div>
    </header>

    <!-- Upload Loader Overlay -->
    <div
      v-if="uploading"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div
        class="bg-white rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl"
      >
        <div class="mb-6">
          <div class="relative mx-auto w-16 h-16">
            <div
              class="animate-spin rounded-full h-16 w-16 border-4 border-gray-200"
            ></div>
            <div
              class="animate-spin rounded-full h-16 w-16 border-4 border-teal-600 border-t-transparent absolute top-0 left-0"
            ></div>
          </div>
        </div>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Uploading Dataset</h3>
        <p class="text-gray-600 mb-4">
          Please wait while we process your ZIP file...
        </p>
        <div class="flex justify-center space-x-1">
          <div class="w-2 h-2 bg-teal-600 rounded-full animate-bounce"></div>
          <div
            class="w-2 h-2 bg-teal-600 rounded-full animate-bounce"
            style="animation-delay: 0.1s"
          ></div>
          <div
            class="w-2 h-2 bg-teal-600 rounded-full animate-bounce"
            style="animation-delay: 0.2s"
          ></div>
        </div>
      </div>
    </div>

    <div class="bg-gradient-to-b from-teal-50 to-white py-16">
      <div class="max-w-4xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">
          Upload Dataset and Train AI Models
        </h2>

        <!-- Upload Section -->
        <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-3">
                Select Dataset (ZIP file)
              </label>
              <div class="flex flex-col sm:flex-row gap-4">
                <input
                  ref="fileInput"
                  @change="handleDatasetFile"
                  type="file"
                  accept=".zip,application/zip,application/x-zip-compressed"
                  class="flex-1 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-teal-500 transition-colors cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                />
                <button
                  @click="uploadDataset"
                  :disabled="!selectedFile || uploading || uploadError"
                  class="px-8 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:from-teal-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2"
                >
                  <svg
                    v-if="uploading"
                    class="animate-spin w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    ></path>
                  </svg>
                  <svg
                    v-else
                    class="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    ></path>
                  </svg>
                  <span>{{
                    uploading ? "Uploading..." : "Upload Dataset"
                  }}</span>
                </button>
              </div>
            </div>

            <!-- Selected File Info -->
            <div v-if="selectedFile" class="bg-gray-50 rounded-lg p-4">
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center"
                >
                  <svg
                    class="w-6 h-6 text-teal-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900">
                    {{ selectedFile.name }}
                  </p>
                  <p class="text-sm text-gray-500">
                    {{ formatFileSize(selectedFile.size) }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- API Response Section -->
        <div
          v-if="uploadResponse || uploadError"
          class="bg-white rounded-2xl shadow-xl p-8"
        >
          <h3 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <svg
              class="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            Upload Response
          </h3>

          <!-- Success Response -->
          <div
            v-if="uploadResponse"
            class="bg-green-50 border border-green-200 rounded-lg p-4"
          >
            <div class="flex items-start space-x-3">
              <div
                class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-semibold text-green-800 mb-2">
                  Upload Successful!
                </h4>
                <pre
                  class="bg-white border rounded p-3 text-sm overflow-x-auto text-gray-800"
                  >{{ JSON.stringify(uploadResponse, null, 2) }}</pre
                >
              </div>
            </div>
          </div>

          <!-- Error Response -->
          <div
            v-if="uploadError"
            class="bg-red-50 border border-red-200 rounded-lg p-4"
          >
            <div class="flex items-start space-x-3">
              <div
                class="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0"
              >
                <svg
                  class="w-5 h-5 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </div>
              <div class="flex-1">
                <h4 class="font-semibold text-red-800 mb-2">Upload Failed</h4>
                <p class="text-red-700">{{ uploadError }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="relative -mt-8 px-4">
      <!-- Generated Images Section -->
      <div v-if="images.length > 0 || generating" class="mb-16">
        <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-7xl mx-auto">
          <h2 class="text-3xl font-bold text-gray-800 mb-8 text-center">
            <span
              class="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
            >
              Generated Designs
            </span>
          </h2>

          <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              v-if="images[0]"
              class="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div class="aspect-square overflow-hidden">
                <img
                  :src="images[0]"
                  alt="Generated Design 1"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between">
                  <h3 class="text-lg font-semibold text-gray-800">Design 1</h3>
                  <div class="flex space-x-2">
                    <button
                      @click="download(images[0])"
                      class="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="generating && images[0] === undefined"
              class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl animate-pulse"
            >
              <div
                class="aspect-square bg-gradient-to-br from-gray-200 to-gray-300"
              ></div>
              <div class="p-6">
                <div class="h-64 bg-gray-300 rounded-lg mb-2"></div>
                <div class="h-3 bg-gray-200 rounded-lg w-2/3"></div>
              </div>
            </div>

            <div
              v-if="images[1]"
              class="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div class="aspect-square overflow-hidden">
                <img
                  :src="images[1]"
                  alt="Generated Design 2"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between">
                  <h3 class="text-lg font-semibold text-gray-800">Design 2</h3>
                  <div class="flex space-x-2">
                    <button
                      @click="download(images[1])"
                      class="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="generating && images[1] === undefined"
              class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl animate-pulse"
            >
              <div
                class="aspect-square bg-gradient-to-br from-gray-200 to-gray-300"
              ></div>
              <div class="p-6">
                <div class="h-64 bg-gray-300 rounded-lg mb-2"></div>
                <div class="h-3 bg-gray-200 rounded-lg w-2/3"></div>
              </div>
            </div>

            <div
              v-if="images[2]"
              class="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div class="aspect-square overflow-hidden">
                <img
                  :src="images[2]"
                  alt="Generated Design 3"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between">
                  <h3 class="text-lg font-semibold text-gray-800">Design 3</h3>
                  <div class="flex space-x-2">
                    <button
                      @click="download(images[2])"
                      class="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="generating && images[2] === undefined"
              class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl animate-pulse"
            >
              <div
                class="aspect-square bg-gradient-to-br from-gray-200 to-gray-300"
              ></div>
              <div class="p-6">
                <div class="h-64 bg-gray-300 rounded-lg mb-2"></div>
                <div class="h-3 bg-gray-200 rounded-lg w-2/3"></div>
              </div>
            </div>

            <div
              v-if="images[3]"
              class="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div class="aspect-square overflow-hidden">
                <img
                  :src="images[3]"
                  alt="Generated Design 4"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between">
                  <h3 class="text-lg font-semibold text-gray-800">Design 4</h3>
                  <div class="flex space-x-2">
                    <button
                      @click="download(images[3])"
                      class="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-if="generating && images[3] === undefined"
              class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-xl animate-pulse"
            >
              <div
                class="aspect-square bg-gradient-to-br from-gray-200 to-gray-300"
              ></div>
              <div class="p-6">
                <div class="h-64 bg-gray-300 rounded-lg mb-2"></div>
                <div class="h-3 bg-gray-200 rounded-lg w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Design Info Section -->
      <div
        v-if="!generating && designId && designHistoryId"
        class="max-w-4xl mx-auto mb-12"
      >
        <div
          class="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-xl"
        >
          <h3 class="text-xl font-bold mb-4 flex items-center">
            <svg
              class="w-6 h-6 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              ></path>
            </svg>
            Design Information
          </h3>
          <div class="grid md:grid-cols-3 gap-4">
            <div class="bg-white/10 rounded-lg p-4">
              <p class="text-white/80 text-sm mb-1">Design ID</p>
              <p class="font-mono text-lg">{{ designId }}</p>
            </div>
            <div class="bg-white/10 rounded-lg p-4">
              <p class="text-white/80 text-sm mb-1">History ID</p>
              <p class="font-mono text-lg">{{ designHistoryId }}</p>
            </div>
            <div class="bg-white/10 rounded-lg p-4">
              <p class="text-white/80 text-sm mb-1">Version</p>
              <p class="font-mono text-lg">{{ designVersion }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Generate Form Section -->
    <div class="bg-gradient-to-b from-gray-50 to-white py-16">
      <Generate
        :api-base-url="apiBaseUrl"
        @generated="handleGeneratedResponse"
        @generating="updateGenerating"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Generate from "./Generate.vue";

// const apiBaseUrl = "https://dev-backend.cloudcouture.co/api/v1";
const apiBaseUrl = "http://localhost:3030/api/v1";

const images = ref([]);
const designId = ref(null);
const designHistoryId = ref(null);
const designVersion = ref(null);

const generating = ref(false);

// Dataset upload states
const selectedFile = ref(null);
const uploading = ref(false);
const uploadResponse = ref(null);
const uploadError = ref(null);
const fileInput = ref(null);

const updateGenerating = (isGenerating) => {
  generating.value = isGenerating;
};

const download = (dataUrl) => {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.target = "_blank";
  link.download = "design.png";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const handleGeneratedResponse = async (response) => {
  images.value = response.images;
  designId.value = response.designId;
  designHistoryId.value = response.designHistoryId;
  designVersion.value = response.designVersion;
  console.log(response);
};

async function fetchDesigns() {
  const response = await fetch(
    `${apiBaseUrl}/designs/list?startDate=2025-12-01&endDate=2025-12-02`
  );
}
fetchDesigns();

async function fetchImages() {
  const response = await fetch(`${apiBaseUrl}/designs/stream-test`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split("--image-stream-boundary");
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (part.includes("Content-Type") && part.includes("base64")) {
        const match = part.match(/data:(image\/\w+);base64,([\s\S]*)/);
        if (match) {
          const base64Url = `data:${match[1]};base64,${match[2].trim()}`;
          images.value.push(base64Url);
        }
      } else if (part.includes("application/json")) {
        try {
          const meta = JSON.parse(
            part.replace(/Content-Type: application\/json\s*/, "").trim()
          );
          designId.value = meta.designId;
          designHistoryId.value = meta.designHistoryId;
          designVersion.value = meta.version;
        } catch (error) {
          console.error("JSON parse error:", error);
        }
        continue;
      }
    }

    buffer = parts[parts.length - 1];
  }
}

const handleDatasetFile = (event) => {
  const file = event.target.files[0];

  if (!file) {
    selectedFile.value = null;
    return;
  }

  // Comprehensive ZIP file validation
  const validMimeTypes = [
    "application/zip",
    "application/x-zip-compressed",
    "multipart/x-zip",
  ];
  const validExtensions = [".zip"];
  const fileName = file.name.toLowerCase();
  const fileExtension = fileName.substring(fileName.lastIndexOf("."));

  const isValidMimeType =
    validMimeTypes.includes(file.type) || file.type === "";
  const isValidExtension = validExtensions.includes(fileExtension);

  if (isValidMimeType && isValidExtension) {
    selectedFile.value = file;
    uploadResponse.value = null;
    uploadError.value = null;
  } else {
    uploadError.value = `Invalid file format. Please select a valid ZIP file. Selected file: ${
      file.name
    } (${file.type || "unknown type"})`;
    selectedFile.value = null;
    event.target.value = "";
  }
};

const uploadDataset = async () => {
  if (!selectedFile.value) {
    uploadError.value = "Please select a ZIP file first.";
    return;
  }

  // Additional validation before upload
  const maxSize = 100 * 1024 * 1024; // 100MB limit
  if (selectedFile.value.size > maxSize) {
    uploadError.value = `File size too large. Maximum allowed size is 100MB. Your file is ${formatFileSize(
      selectedFile.value.size
    )}.`;
    return;
  }

  uploading.value = true;
  uploadResponse.value = null;
  uploadError.value = null;

  try {
    const formData = new FormData();
    formData.append("file", selectedFile.value);

    const response = await fetch(`${apiBaseUrl}/datasets/upload`, {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (response.ok) {
      uploadResponse.value = result;
      // Clear the file input after successful upload
      if (fileInput.value) {
        fileInput.value.value = "";
      }
      selectedFile.value = null;
    } else {
      uploadError.value = result.message || "Upload failed. Please try again.";
    }
  } catch (error) {
    console.error("Upload error:", error);
    uploadError.value = "Network error: " + error.message;
  } finally {
    uploading.value = false;
  }
};

const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// fetchImages();
</script>