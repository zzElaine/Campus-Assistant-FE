<template>
  <el-dialog v-model="dialogVisible" width="600px" :title="isAdd ? '新增失物招领' : (readonly ? '查看联系方式' : '编辑失物招领')">
    <template v-if="readonly">
      <el-descriptions :column="1" bordered>  <!-- 查看联系方式模式 -->
        <el-descriptions-item label="物品">{{ form.name }}</el-descriptions-item>
        <el-descriptions-item label="联系方式">{{ form.contact}}</el-descriptions-item>
        <el-descriptions-item label="描述">{{ form.description }}</el-descriptions-item>
      </el-descriptions>
    </template>

    <template v-else>
      <!-- 编辑/新增模式 -->
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="物品类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio :label="1">丢失</el-radio>
            <el-radio :label="2">捡到</el-radio>
          </el-radio-group>
        </el-form-item>
        
        <el-form-item label="物品名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        
        <!-- 状态下拉选择 -->
        <el-form-item label="物品分类" prop="categoryCode">
          <el-select v-model="form.categoryCode" placeholder="请选择分类">
            <el-option label="电子产品" :value="1" />
            <el-option label="书籍文具" :value="2" />
            <el-option label="衣物配饰" :value="3" />
            <el-option label="证件卡片" :value="4" />
            <el-option label="其他物品" :value="5" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="物品描述" prop="description">
          <el-input type="textarea" v-model="form.description" />
        </el-form-item>
        
        <el-form-item label="丢失/捡到地点" prop="location">
          <el-input v-model="form.location" />
        </el-form-item>
        
        <el-form-item label="丢失/捡到时间" prop="lostTime">
          <el-input v-model="form.lostTime" placeholder="例如：2023-01-01T10:00" />
        </el-form-item>
        
        <el-form-item label="联系方式" prop="contact">
          <el-input v-model="form.contact" />
        </el-form-item>
      </el-form>
    </template>

    <template #footer>
      <el-button @click="dialogVisible = false">关闭</el-button>
      <el-button type="primary" @click="onSubmit" v-if="!readonly">{{ isAdd ? '新增' : '更新' }}</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { ref, reactive } from "vue";
import axios from "axios";

const dialogVisible = ref(false);// 对话框是否可见
const readonly = ref(false);
const isAdd = ref(false); // 新增模式标识
const formRef = ref();

const form = ref({
  id: undefined,
  name: "",
  type: 1,
  categoryCode: "",
  description: "",
  location: "",
  lostTime: "",
  contact: ""
});

// 表单验证规则
const rules = {
  name: [{ required: true, message: '请输入物品名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择物品类型', trigger: 'change' }],
  categoryCode: [{ required: true, message: '请选择物品分类', trigger: 'change' }],
  description: [{ required: true, message: '请输入物品描述', trigger: 'blur' }],
  contact: [{ required: true, message: '请输入联系方式', trigger: 'blur' }]
};

const open = (row, isReadonly = false, addMode = false) => {
  form.value = { 
    id: undefined,
    name: "",
    type: 1,
    categoryCode: "",
    description: "",
    location: "",
    lostTime: "",
    contact: "",
    userId:1000, // 临时用户ID，实际应用中应替换为真实用户ID
    ...row 
  };
  readonly.value = isReadonly;
  isAdd.value = addMode; // 设置是否为新增模式
  dialogVisible.value = true;
};

defineExpose({ open });

const emit = defineEmits(["on-update"]);

const onSubmit = async () => {
  if (readonly.value) {
    dialogVisible.value = false;// 关闭对话框
    return;
  }
  
  // 表单验证
  await formRef.value.validate();
  
  try {
    if (isAdd.value) {
      // 新增模式
      await axios.post(`/lost-found`, form.value);
      ElMessage.success("新增成功");
    } else {
      // 编辑模式
      await axios.patch(`/lost-found`, form.value);
      ElMessage.success("修改成功");
    }
    dialogVisible.value = false;
    emit("on-update");
  } catch (e) {
    console.error("操作失败", e);
    ElMessage.error(isAdd.value ? "新增失败" : "修改失败");
  }
};
</script>