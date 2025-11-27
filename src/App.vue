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
        @generated="handleGeneratedResponse"
        @generating="updateGenerating"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Generate from "./Generate.vue";

const images = ref([]);
const designId = ref(null);
const designHistoryId = ref(null);
const designVersion = ref(null);

const generating = ref(false);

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

async function fetchImages() {
  const response = await fetch(
    "http://localhost:3030/api/v1/designs/stream-test"
  );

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

// fetchImages();
</script>