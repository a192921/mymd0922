<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import { useRouter } from 'vue-router'
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue'

const router = useRouter()  // 使用路由
const formRef = ref(null)
const loading = ref(false)
const form = ref({ username: '', password: '', remember: true })

const rules = {
  username: [
    { required: true, message: 'Please enter your username', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please enter your password', trigger: 'blur' }
  ]
}

function onSubmit () {
  formRef.value
    .validate()
    .then(() => {
      loading.value = true
      setTimeout(() => {
        loading.value = false
        console.log('router:', router)
        message.success(`Welcome back, ${form.value.username || 'user'}!`)
        
        router.push('/home')// 登入成功後跳轉
        
      }, 900)
    })
    .catch(() => {
      // 驗證失敗
    })
}
</script>


<template>
  <div class="login-page">
    <a-card class="login-card" :bordered="false">
      <div class="logo">Login</div>
      <a-form
        :model="form"
        :rules="rules"
        ref="formRef"
        layout="vertical"
        @submit.prevent="onSubmit"
      >
        <a-form-item name="username">
          <a-input
            v-model:value="form.username"
            placeholder="Username or email"
            prefix=""
            :size="'large'"
          />
        </a-form-item>

        <a-form-item name="password">
          <a-input-password
            v-model:value="form.password"
            placeholder="Password"
            prefix=""
            :size="'large'"
          />
        </a-form-item>

        <div class="row-between">
          <a-form-item name="remember" no-style>
            <a-checkbox v-model:checked="form.remember">Remember me</a-checkbox>
          </a-form-item>

          <a href="#" class="forgot">Forgot password?</a>
        </div>

        <a-form-item>
          <a-button
            type="primary"
            block
            :loading="loading"
            size="large"
            @click="onSubmit"
          >
            Sign in
          </a-button>
        </a-form-item>

        <!-- <div class="divider">or sign in with</div> -->
        <!-- <div class="socials">
          <a-button shape="circle" icon="google" />
          <a-button shape="circle" icon="github" />
          <a-button shape="circle" icon="facebook" />
        </div> -->
      </a-form>

      <div class="signup">
        Don't have an account? <a href="#">Sign up</a>
      </div>
    </a-card>
  </div>
</template>


<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
  padding: 24px;
}

.login-card {
  width: 380px;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.logo {
  font-size: 22px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 18px;
}

.row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.forgot {
  font-size: 14px;
}

.divider {
  text-align: center;
  margin: 12px 0;
  color: rgba(0,0,0,0.45);
}

.socials {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 12px;
}

.signup {
  text-align: center;
  margin-top: 8px;
  color: rgba(0,0,0,0.65);
}
</style>
