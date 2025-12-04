<template>
  <div class="relative">
    <!-- Enhanced Full Page Loader -->
    <div
      v-if="generating"
      class="fixed inset-0 bg-gradient-to-br from-indigo-900/90 via-purple-900/90 to-pink-900/90 flex items-center justify-center z-50 backdrop-blur-sm"
    >
      <div
        class="bg-white rounded-3xl p-12 flex flex-col items-center shadow-2xl max-w-md mx-4"
      >
        <div class="relative mb-8">
          <div
            class="animate-spin rounded-full h-20 w-20 border-4 border-gray-200"
          ></div>
          <div
            class="animate-spin rounded-full h-20 w-20 border-4 border-indigo-600 border-t-transparent absolute top-0 left-0"
          ></div>
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-2">Creating Magic</h3>
        <p class="text-gray-600 text-center mb-4">
          Our AI is crafting your perfect design
        </p>
        <div class="flex space-x-1">
          <div class="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"></div>
          <div
            class="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
            style="animation-delay: 0.1s"
          ></div>
          <div
            class="w-2 h-2 bg-pink-600 rounded-full animate-bounce"
            style="animation-delay: 0.2s"
          ></div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto p-6">
      <div class="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <!-- Header Section -->
        <div
          class="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white"
        >
          <h2 class="text-3xl font-bold mb-2">Design Generator</h2>
          <p class="text-indigo-100">
            Create stunning AI-powered designs with advanced customization
            options
          </p>
        </div>

        <div class="p-8">
          <!-- Enhanced Tab Selector -->
          <div class="mb-8">
            <div class="flex bg-gray-100 rounded-2xl p-1 max-w-md mx-auto">
              <button
                @click="activeTab = 'generate'"
                :class="[
                  'flex-1 px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-200',
                  activeTab === 'generate'
                    ? 'bg-white text-indigo-600 shadow-lg'
                    : 'text-gray-600 hover:text-gray-800',
                ]"
                type="button"
              >
                <span class="flex items-center justify-center">
                  <svg
                    class="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    ></path>
                  </svg>
                  Generate
                </span>
              </button>
              <button
                @click="activeTab = 'regenerate'"
                :class="[
                  'flex-1 px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-200',
                  activeTab === 'regenerate'
                    ? 'bg-white text-indigo-600 shadow-lg'
                    : 'text-gray-600 hover:text-gray-800',
                ]"
                type="button"
              >
                <span class="flex items-center justify-center">
                  <svg
                    class="w-4 h-4 mr-2"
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
                  Regenerate
                </span>
              </button>
            </div>
          </div>

          <form @submit.prevent="submitForm" class="space-y-8">
            <!-- AI Provider Section -->
            <div
              class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100"
            >
              <div class="flex items-center mb-4">
                <div
                  class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3"
                >
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  AI Configuration
                </h3>
              </div>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >AI Provider *</label
                  >
                  <select
                    v-model="form.provider"
                    required
                    class="enhanced-input"
                  >
                    <option value="">Select AI Provider</option>
                    <option value="openai">🤖 OpenAI</option>
                    <option value="gemini">💎 Gemini</option>
                  </select>
                </div>
                <!-- Show Design ID and Source Version only for Regenerate tab -->
                <div
                  v-if="activeTab === 'regenerate'"
                  class="grid md:grid-cols-2 gap-4"
                >
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Design ID</label
                    >
                    <input
                      v-model="form.design_id"
                      type="text"
                      class="enhanced-input"
                      placeholder="Enter existing design ID"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Source Version</label
                    >
                    <input
                      v-model="form.source_version"
                      type="text"
                      class="enhanced-input"
                      placeholder="Enter source version"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Main Content Section -->
            <div
              class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100"
            >
              <div class="flex items-center mb-4">
                <div
                  class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3"
                >
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  Design Content
                </h3>
              </div>

              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Design Prompt *</label
                  >
                  <textarea
                    v-model="form.prompt"
                    required
                    rows="4"
                    class="enhanced-input resize-none"
                    placeholder="Describe your desired design in detail..."
                  ></textarea>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Reference Image</label
                  >
                  <div class="space-y-3">
                    <input
                      @change="handleFileChange($event, 'reference_image')"
                      type="file"
                      accept="image/*"
                      class="enhanced-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                    <div
                      v-if="form.reference_image"
                      class="relative inline-block"
                    >
                      <img
                        :src="getImagePreview(form.reference_image)"
                        alt="Reference preview"
                        class="w-24 h-24 object-cover rounded-lg shadow-md"
                      />
                      <button
                        @click="removeFile('reference_image')"
                        type="button"
                        class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Design Settings Section -->
            <div
              class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100"
            >
              <div class="flex items-center mb-4">
                <div
                  class="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3"
                >
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  Design Settings
                </h3>
              </div>

              <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Render Size</label
                  >
                  <select v-model="form.render_size" class="enhanced-input">
                    <option value="small">📱 Small</option>
                    <option value="medium">💻 Medium</option>
                    <option value="large">🖥️ Large</option>
                    <option value="xlarge">📺 X-Large</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Body Type</label
                  >
                  <select v-model="form.body_type" class="enhanced-input">
                    <option value="portrait">🧍 Portrait</option>
                    <option value="landscape">🏞️ Landscape</option>
                    <option value="square">⬜ Square</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Image Ratio</label
                  >
                  <select v-model="form.image_ratio" class="enhanced-input">
                    <option value="1:1">1:1 Square</option>
                    <option value="4:3">4:3 Standard</option>
                    <option value="16:9">16:9 Widescreen</option>
                    <option value="3:2">3:2 Classic</option>
                  </select>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Primary Color</label
                  >
                  <div class="flex space-x-2">
                    <input
                      v-model="form.color"
                      type="color"
                      class="w-12 h-10 border border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 transition-colors"
                    />
                    <input
                      v-model="form.color"
                      type="text"
                      class="enhanced-input flex-1"
                      placeholder="#000000"
                    />
                  </div>
                </div>
              </div>
            </div>

            <!-- Fabric Section -->
            <div
              class="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100"
            >
              <div class="flex items-center mb-4">
                <div
                  class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3"
                >
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  Fabric Options
                </h3>
              </div>

              <div class="space-y-4">
                <div class="grid md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Upload Fabric Image</label
                    >
                    <div class="space-y-3">
                      <input
                        @change="handleFileChange($event, 'fabric_image')"
                        type="file"
                        accept="image/*"
                        class="enhanced-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                      />
                      <div
                        v-if="form.fabric_image"
                        class="relative inline-block"
                      >
                        <img
                          :src="getImagePreview(form.fabric_image)"
                          alt="Fabric preview"
                          class="w-24 h-24 object-cover rounded-lg shadow-md"
                        />
                        <button
                          @click="removeFile('fabric_image')"
                          type="button"
                          class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Select Existing Fabric</label
                    >
                    <select v-model="form.fabric_id" class="enhanced-input">
                      <option value="">Choose fabric...</option>
                      <option
                        v-for="fabric in fabrics"
                        :key="fabric.id"
                        :value="fabric.id"
                      >
                        {{ fabric.title }}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Fabric Description</label
                  >
                  <textarea
                    v-model="form.fabric_prompt"
                    rows="3"
                    class="enhanced-input resize-none"
                    placeholder="Describe the fabric style, texture, or characteristics..."
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Pattern Section -->
            <div
              class="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-2xl p-6 border border-teal-100"
            >
              <div class="flex items-center mb-4">
                <div
                  class="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center mr-3"
                >
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  Pattern Options
                </h3>
              </div>

              <div class="space-y-4">
                <div class="grid md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Upload Pattern Image</label
                    >
                    <div class="space-y-3">
                      <input
                        @change="handleFileChange($event, 'pattern_image')"
                        type="file"
                        accept="image/*"
                        class="enhanced-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                      />
                      <div
                        v-if="form.pattern_image"
                        class="relative inline-block"
                      >
                        <img
                          :src="getImagePreview(form.pattern_image)"
                          alt="Pattern preview"
                          class="w-24 h-24 object-cover rounded-lg shadow-md"
                        />
                        <button
                          @click="removeFile('pattern_image')"
                          type="button"
                          class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Select Existing Pattern</label
                    >
                    <select v-model="form.pattern_id" class="enhanced-input">
                      <option value="">Choose pattern...</option>
                      <option
                        v-for="pattern in patterns"
                        :key="pattern.id"
                        :value="pattern.id"
                      >
                        {{ pattern.title }}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Pattern Description</label
                  >
                  <textarea
                    v-model="form.pattern_prompt"
                    rows="3"
                    class="enhanced-input resize-none"
                    placeholder="Describe the pattern style, complexity, or visual characteristics..."
                  ></textarea>
                </div>
              </div>
            </div>

            <!-- Logo Section -->
            <div
              class="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-2xl p-6 border border-yellow-100"
            >
              <div class="flex items-center mb-4">
                <div
                  class="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center mr-3"
                >
                  <svg
                    class="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    ></path>
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-gray-800">
                  Logo & Branding
                </h3>
              </div>

              <div class="space-y-4">
                <div class="grid md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Upload Logo</label
                    >
                    <div class="space-y-3">
                      <input
                        @change="handleFileChange($event, 'logo_image')"
                        type="file"
                        accept="image/*"
                        class="enhanced-input file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-yellow-700 hover:file:bg-yellow-100"
                      />
                      <div v-if="form.logo_image" class="relative inline-block">
                        <img
                          :src="getImagePreview(form.logo_image)"
                          alt="Logo preview"
                          class="w-24 h-24 object-cover rounded-lg shadow-md"
                        />
                        <button
                          @click="removeFile('logo_image')"
                          type="button"
                          class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2"
                      >Logo Placement</label
                    >
                    <select
                      v-model="form.logo_placement"
                      class="enhanced-input"
                    >
                      <option value="">No logo placement</option>
                      <option value="top-left">↖️ Top Left</option>
                      <option value="top-center">⬆️ Top Center</option>
                      <option value="top-right">↗️ Top Right</option>
                      <option value="center">🎯 Center</option>
                      <option value="bottom-left">↙️ Bottom Left</option>
                      <option value="bottom-center">⬇️ Bottom Center</option>
                      <option value="bottom-right">↘️ Bottom Right</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2"
                    >Logo Description</label
                  >
                  <input
                    v-model="form.logo_prompt"
                    type="text"
                    class="enhanced-input"
                    placeholder="Describe logo style or requirements"
                  />
                </div>
              </div>
            </div>

            <!-- Submit Button -->
            <div class="flex justify-center pt-8 border-t border-gray-100">
              <button
                :disabled="generating"
                type="submit"
                class="enhanced-btn group"
              >
                <span v-if="generating" class="flex items-center">
                  <div
                    class="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"
                  ></div>
                  {{
                    activeTab === "generate"
                      ? "Creating Design..."
                      : "Regenerating..."
                  }}
                </span>
                <span v-else class="flex items-center">
                  <svg
                    class="w-5 h-5 mr-2 group-hover:scale-110 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                  {{
                    activeTab === "generate"
                      ? "Generate Design"
                      : "Regenerate Design"
                  }}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  apiBaseUrl: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["generated", "generating"]);

const activeTab = ref("generate");
const fabrics = ref([]);
const patterns = ref([]);
const generating = ref(false);

const form = ref({
  provider: "gemini",
  design_id: "",
  source_version: "",
  prompt: "",
  reference_image: null,
  render_size: "medium",
  body_type: "portrait",
  image_ratio: "4:3",
  color: "",
  fabric_image: null,
  fabric_id: "",
  fabric_prompt: "",
  pattern_image: null,
  pattern_id: "",
  pattern_prompt: "",
  logo_image: null,
  logo_prompt: "",
  logo_placement: "",
  ignore_reference_image: false,
  ignore_fabric_image: false,
  ignore_pattern_image: false,
  ignore_logo_image: false,
});

async function fetchFabrics() {
  try {
    const res = await fetch(`${props.apiBaseUrl}/designs/fabrics`);
    const data = await res.json();
    fabrics.value = data?.data;
  } catch (error) {
    console.error("Error fetching fabrics:", error);
  }
}

async function fetchPatterns() {
  try {
    const res = await fetch(`${props.apiBaseUrl}/designs/patterns`);
    const data = await res.json();
    patterns.value = data?.data;
  } catch (error) {
    console.error("Error fetching patterns:", error);
  }
}

function handleFileChange(event, fieldName) {
  const file = event.target.files[0];
  if (file) {
    form.value[fieldName] = file;
    form.value.ignore[fieldName] = false;
  }
}

function removeFile(fieldName) {
  form.value[fieldName] = null;
  form.value[`ignore_${fieldName}`] = true;
  // Clear the input element
  const inputElement =
    event.target.closest(".space-y-3")?.querySelector('input[type="file"]') ||
    event.target.closest(".space-y-4")?.querySelector('input[type="file"]');
  if (inputElement) {
    inputElement.value = "";
  }
}

function getImagePreview(file) {
  if (file && typeof file === "object") {
    return URL.createObjectURL(file);
  }
  return "";
}

async function submitForm() {
  console.log(form.value);
  if (generating.value) return;
  generating.value = true;
  emit("generating", true);
  const payload = new FormData();
  Object.entries(form.value).forEach(([key, value]) => {
    if (value !== null && value !== "") {
      payload.append(key, value);
    }
  });
  try {
    const res = await fetch(`${props.apiBaseUrl}/designs/generate`, {
      method: "POST",
      body: payload,
    });
    const result = await res.json();
    console.log(result);
    emit("generated", {
      images: result.data.generatedImages,
      designId: result.data.designId,
      designHistoryId: result.data.designHistoryId,
      designVersion: result.data.version,
    });
    emit("generating", false);
    generating.value = false;
  } catch (err) {
    alert("Error: " + err.message);
    emit("generating", false);
    generating.value = false;
  }
}

onMounted(() => {
  fetchFabrics();
  fetchPatterns();
});
</script>

<style scoped>
/* Enhanced Input Styles */
.enhanced-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  background-color: white;
  color: #374151;
  transition: all 0.2s ease;
  font-size: 0.875rem;
}

.enhanced-input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.enhanced-input:hover {
  border-color: #d1d5db;
}

.enhanced-textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  background-color: white;
  color: #374151;
  transition: all 0.2s ease;
  resize: none;
  font-size: 0.875rem;
}

.enhanced-textarea:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.enhanced-textarea:hover {
  border-color: #d1d5db;
}

/* Enhanced Button Styles */
.enhanced-btn {
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%);
  color: white;
  font-weight: 600;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
  cursor: pointer;
  border: none;
  font-size: 1rem;
}

.enhanced-btn:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.enhanced-btn:active {
  transform: translateY(0) scale(0.98);
}

.enhanced-btn:focus {
  outline: none;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.3);
}

.enhanced-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.enhanced-btn:disabled:hover {
  transform: none;
}
</style>
