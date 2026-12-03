# 为什么 CLIP / SigLIP 的末层特征有时不适合局部任务？

## 面试口述

**问：为什么最后一个 Transformer Block 会“丢弃”局部细粒度信息？**

**答：更准确地说，原始 CLIP / SigLIP 主要优化整图与文本的匹配，不保证每个 patch 都保留容易读取的空间细节。** 深层特征会围绕训练目标重新组织，注意力混合和全局池化可能弱化局部差异，因此识别“是什么”很强，却不一定最适合判断“具体在哪里”。但不能说最后一层必然删除细节：patch 仍可间接受到全局损失的训练，Transformer Block 通常也没有降维。做分割或几何任务时，我会比较末层、倒数第二层和多层融合，再考虑加入局部监督。

## 原理拆解

### 1. 训练目标：整图匹配正确，不代表每个位置都正确

原始 CLIP 的对比损失、原始 SigLIP 的图文配对 sigmoid 损失，都在**全局图像表示与文本表示**上计算，并没有要求每个 patch 分别对齐它对应的局部文本或像素标签。比如描述是“一只狗”，学到狗脸可能就足以降低损失，尾巴边界和背景纹理未必得到同等约束；如果文本强调花纹或数量，这些细节也可能成为有效信号。[CLIP 原论文](https://proceedings.mlr.press/v139/radford21a.html) · [SigLIP 原论文](https://arxiv.org/abs/2303.15343)

这里要区分两个概念：**没有显式局部监督，不等于没有梯度；没有被目标要求保留，也不等于一定被主动删除。**

### 2. 梯度路径：CLIP 的 CLS 与 SigLIP 的池化并不相同

**原始 CLIP ViT：** 最后只读取 CLS，经 LayerNorm 和投影得到图像向量。最后一个 block 的输入 patch 会作为 K、V 参与 CLS 的更新，因而能收到来自全局损失的梯度；但该 block 最终输出的 patch 行不再被这一路损失读取。最后的 MLP 按 token 独立计算，参数虽然共享，却主要由 CLS 那一行的使用路径获得监督。**这解释了为什么“最后输出的 patch”与“供 CLS 读取的前一层 patch”不能等同看待。** 这是依据[官方计算图](https://github.com/openai/CLIP/blob/main/clip/model.py)作出的梯度路径分析。

**SigLIP 的 MAP（注意力池化）：** 池化头读取最后一层的 patch 特征，把它们作为 K、V，因此末层 patch 仍在损失的计算路径中，不能照搬上述“输出 patch 不被读取”的结论。[SigLIP 2 的架构说明](https://arxiv.org/html/2502.14786v1#S2.SS1)明确沿用 SigLIP 的 MAP 设计。

为了直观理解，把单个池化头简化为：

```text
g = Σᵢ aᵢ vᵢ
∂L/∂vᵢ = aᵢ · ∂L/∂g  （固定注意力权重时的 V 分支）
```

权重小的区域，在这条分支上收到的梯度较弱；真实网络还存在经过 K 和注意力权重的梯度。因此，**“低权重意味着完全没梯度”仍然不成立**。多个 patch 汇成一个向量，也无法保证局部信息都能从这个全局向量中恢复。

### 3. 信息瓶颈与注意力：可以解释现象，不能替代证据

**瓶颈主要看聚合与任务约束。** 标准 ViT block 通常保持 token 数和通道维度，MLP 常先扩展再投回原宽度；不能把“最后一个 block”直接说成“降维层”。全局池化把多个 token 汇总，才是明显的聚合瓶颈。有限维度可能带来表示取舍，但不意味着语义与纹理必须占据互斥的正交通道，也不足以证明模型在执行严格的信息瓶颈优化。

**注意力可能偏向判别区域，但不是必然赢家通吃。** 多头注意力和残差路径都可能保留其他信息；注意力权重也不能直接等同于信息保留量或因果重要性。CLS 或 MAP 关注狗脸，并不意味着所有 patch 的自注意力都只关注狗脸。

一个更具体的实证是 **ClearCLIP**：作者发现某些 CLIP 的残差特征中，全局方向占优会削弱局部可区分性，并通过调整最后层的残差、注意力和 FFN 改善开放词汇分割。论文也指出，**单独去掉 FFN 并不一定改善结果**。这支持“局部信息可能被掩盖或不易读取”，不能推广成“所有视觉 Transformer 的末层都会丢细节”。[ClearCLIP 原论文](https://arxiv.org/html/2407.12442v1)

## 三个追问

### 为什么常用倒数第二层，而不是最后一层？

倒数第二层有时兼顾语义和局部差异；对原始 CLIP ViT，它还是末层 CLS 读取 K、V 的输入。但**哪一层最好取决于模型、取特征的位置、读出头和下游任务**。比较时固定分辨率、归一化及读出头的训练设置，看分割 mIoU、关键点匹配或深度误差，不能只凭热力图下结论。

### 如何区分“信息丢了”和“信息不好读”？

先比较不同层在同一读出头下的效果，再增加适量读出能力或融合多层。如果换一种读法就能恢复局部预测，说明至少部分信息仍在表示里。线性探针表现差，只能说明信息不容易被线性读取，不能单独证明信息已彻底消失。

### 想保留细粒度信息，训练上怎么改？

加入 patch 级特征蒸馏、掩码预测、区域图文对齐，或分割／深度等局部任务，让目标明确奖励位置与细节。**SigLIP 2 已经增加了定位相关训练、自蒸馏和逐 patch 掩码预测，并报告密集任务收益**，所以“SigLIP 没有局部监督”的说法必须限定到原始训练方案。[SigLIP 2 原论文](https://arxiv.org/html/2502.14786v1#S2.SS3)

## Patch 如何输入，Register 如何学会当寄存器？

### Patch Embedding：一次卷积得到一串向量

以批量输入 `[B,3,224,224]`、patch 大小 16、通道数 768 为例：

```python
patches = nn.Conv2d(3, 768, kernel_size=16, stride=16)(images)
# [B, 768, 14, 14]
tokens = patches.flatten(2).transpose(1, 2)
# [B, 196, 768]
```

这等价于将每个 `16×16×3` 像素块展平，再用共享线性层投影到 768 维；卷积是高效实现，并非唯一实现。加上 CLS 与 K 个 Register 后，序列长度为 `197+K`。

**位置编码要按实现区分：** DINOv2 先给 CLS 和 patch 加位置编码，再插入 Register。因此 Register 有独立可学习的 token 向量，但没有额外的位置编码，也不对应图像网格坐标；不能把 token embedding 与 position embedding 混为一谈。[DINOv2 官方实现](https://github.com/facebookresearch/dinov2/blob/main/dinov2/models/vision_transformer.py)

### 没有专门的 Register Loss，为什么仍能学？

Register 是可学习向量，并非一直为零的空槽。它们与图像 token 一起参与自注意力：某层读取 patch 信息，后续层的 CLS 或 patch 再读取 Register。只要这条信息路径影响主任务输出，主任务 loss 就能反向更新 Register 初始向量与相关注意力参数。**没有专门的监督标签，不等于没有损失约束。**

《Vision Transformers Need Registers》观察到，一些 ViT 会出现高范数 token，常位于信息较少的背景区域；这些 token 承担了内部计算、全局信息存储的角色。加入额外 token 并训练后，能减少空间特征中的这类伪影，改善部分密集任务。“草稿本”是理解这种作用的比喻，不代表每个 Register 被指定保存光照、类别或其他固定变量。[原论文](https://arxiv.org/abs/2309.16588)

不能说梯度下降“立刻搬家”，也不能把特定实验中的范数差异当成所有模型固定超过十倍的规律。Register 数量是超参数；在已训练模型中临时插入随机 token，不等于已获得相同能力。

## 端到端训练，为什么各层仍有分工？

**端到端表示各层由同一个目标联合优化，不表示各层收到相同梯度。** 梯度取决于下游计算的 Jacobian、注意力路径、残差与归一化，而非仅由“离 loss 多远”决定。

```text
hₗ₊₁ = fₗ₊₁(hₗ)
∂L/∂hₗ = (∂hₗ₊₁/∂hₗ)ᵀ · ∂L/∂hₗ₊₁
```

中间层需要提供后续计算可用的表示，输出端需要适配读出头，因此可能形成不同侧重。但不能推出“最后一层梯度最大”“保留纹理就一定受惩罚”或“中间层必须保存所有空间细节”。细节可以被保留、重新编码，也可以更早被舍弃；只要不影响目标，loss 未必能区分这些方案。

**面试口述：** 各层分工来自计算图和任务目标共同塑造；原始 CLIP ViT 的末层输出 patch 缺少直接读出约束，是一个具体结构原因。至于哪层最适合定位或 VLM，需要逐层评测，而不能从端到端训练推导出末层必然最差。

## 哪些论文真正支持选中间层或融合多层？

### LLaVA-1.5：选层配置不等于消融证明

不要引用“Table 1 证明 -2 相比 -1 全面显著上涨”。核对原文，**表 1 是多任务回答格式的示例**，不是视觉特征选层实验。使用倒数第二层的工程配置，也不能单独证明它对所有任务优于最后一层。[LLaVA-1.5 原论文](https://arxiv.org/html/2310.03744v2)

### Perception Encoder：中间层可能包含更好的下游表示

这篇论文直接研究“最好的视觉表示未必在网络输出端”，并利用中间层表示进行下游对齐。它支持按任务选择表示层，但不应改写为“所有对比模型都在倒数 2～4 层达到峰值、末层必然断崖下降”。最佳层必须结合模型、任务与具体实验图表判断。[Perception Encoder 原论文](https://arxiv.org/abs/2504.13181)

### Cambrian-1：视觉编码器比较与空间感知聚合

论文系统比较多种视觉编码器，提出 CV-Bench，并用 SVA 将高分辨率视觉信息与语言模型连接、压缩视觉 token，同时保留空间结构。它支持重视视觉表示与空间聚合；不能把 SVA 直接等同于“融合同一个 ViT 的不同深度”，也不能据此声称证明了逐层空间能力单调退化。[Cambrian-1 原论文](https://arxiv.org/abs/2406.16860)

### Dense Connector：多层视觉特征具有互补性

论文将视觉编码器的多层特征用于视觉语言连接器，并在多种模型和基准上验证收益。它支持“只读取单一高层可能没有充分利用视觉信息”，但融合更好并不意味着末层独自删除了所有边缘或 OCR 信息。[Dense Connector 原论文](https://arxiv.org/abs/2405.13800)

**引用时的结论：** 中间层可能更适合特定任务，多层特征也可能互补；配置选择、性能消融和机制解释是三类不同证据，不要互相替代。

## 视觉预训练与 VLM / VLA：为什么会有两种切片？

**面试口述：** 视觉预训练决定编码器学什么，下游接口决定读取哪些特征。原始 CLIP ViT 用 CLS 做全局图文对齐；LLaVA 等模型常取 patch 特征接入语言模型，以保留多个空间位置的信息。这是两种任务的读出方式，不能概括成所有 ViT 都先只训 CLS，再统一取倒数第二层。

### 阶段一：视觉编码器自身预训练

送入视觉模型 API 的通常是 `[B,3,H,W]` 像素张量；经过 Patch Embedding、位置编码和特殊 token 拼接后，进入 Transformer blocks 的才是 token 序列。只有采用 CLS 和 K 个 Register 的架构，长度才是 `1+K+N`；原始 CLIP ViT 没有 Register，SigLIP 也不能直接套用 CLS 结构。

对于**仅由末层 CLS 读出的全局损失**，`h[:,0,:]` 经归一化、投影后进入损失。未被读取的末层 patch / register 输出行，对这一损失的直接梯度为零；但前一层的这些 token 可作为 K、V 影响末层 CLS，因此仍能反向传播。Token 激活与网络参数不是同一回事，也不能说这些 token“完全不参与训练”。Register 的作用是学出来的内部计算空间，不是预设的冗余信息桶。

DINOv2 还包含 patch 级自蒸馏目标：被遮挡位置预测教师的特征分布，不能笼统称作像素重建。SigLIP 的 MAP 则读取末层 patch；具体监督路径必须对应实际模型。[CLIP 实现](https://github.com/openai/CLIP/blob/main/clip/model.py) · [DINOv2 原论文](https://arxiv.org/abs/2304.07193)

### 阶段二：接入 VLM 或 VLA

典型流程是 `图像 → 视觉编码器 → 选层与选 token → Projector / Resampler → 语言模型或动作模块`。采用 `[CLS, REG…, PATCH…]` 布局时，`[:,1+K:,:]` 可提取 patch；但有些接口已返回纯 patch，不能再切一次。传递多个视觉 token 通常更利于局部理解，并不意味着每个 token 保留了全部像素细节，也不意味着单个全局向量完全不含位置。

语言生成通常在目标文本位置计算交叉熵，视觉输入位置往往使用忽略标签；视觉 token 仍可通过影响文本预测获得梯度。是否更新视觉编码器，取决于冻结参数、`no_grad` / `detach` 和优化器设置。**原始 OpenVLA 使用离散动作 token 预测；π₀ 的连续动作生成采用 flow matching，不能一律写成动作 token 交叉熵。** [OpenVLA](https://arxiv.org/abs/2406.09246) · [π₀](https://arxiv.org/abs/2410.24164)

### 两阶段对照

<table>
<thead><tr><th>情形</th><th>读取什么</th><th>梯度与用途</th></tr></thead>
<tbody>
<tr><td>原始 CLIP ViT 预训练</td><td>末层 CLS，经归一化与投影</td><td>全局图文对齐；内部 patch 可间接获得梯度</td></tr>
<tr><td>带局部目标的视觉预训练</td><td>全局表示与指定 patch</td><td>同时学习全局和局部特征，依具体损失而定</td></tr>
<tr><td>LLaVA 类视觉语言接口</td><td>指定层 patch，映射到语言隐藏维度</td><td>作为生成条件；视觉编码器可冻结或微调</td></tr>
<tr><td>机器人 VLA</td><td>视觉特征，常结合语言与机器人状态</td><td>离散动作预测或连续动作建模，依架构而定</td></tr>
</tbody></table>

### 倒数第二层是常见选择，不是统一标准

- **LLaVA-1.5：** 常见配置选择 CLIP 倒数第二层，patch 模式去掉 CLS；原始 CLIP 没有 Register。官方接口也支持 `cls_patch`，说明保留 CLS 是可选策略。[选层代码](https://github.com/haotian-liu/LLaVA/blob/main/llava/model/multimodal_encoder/clip_encoder.py)
- **OpenVLA：** 官方 Prismatic 实现从视觉分支取倒数第二个 block 的 patch，融合分支沿通道维拼接，再投影。它使用 `get_intermediate_layers`，不是必须手动写 `hidden_states[-2]` 与前缀切片。[官方实现](https://github.com/openvla/openvla/blob/main/prismatic/extern/hf/modeling_prismatic.py)
- **早期 Qwen-VL：** 使用带可学习 query 的视觉语言适配器压缩视觉序列，不能归为“全部原始 patch 经两层 MLP 直接送入 LLM”的同一种接口。[原论文](https://arxiv.org/html/2308.12966v3)

Register 或 MAP 的存在，不足以保证最后一层最好；没有它们，也不足以证明倒数第二层最好。层号、归一化位置、token 布局和训练目标都要结合代码确认。

### PyTorch 示例：限定为 LLaVA 风格 CLIP 接口

```python
# 示例假设：CLIPVisionModel；有 CLS、无 Register。
# frozen=True 表示只训练后续模块。
with torch.set_grad_enabled(not frozen):
    out = vision_model(pixel_values, output_hidden_states=True)
    h = out.hidden_states[-2]       # 通常为倒数第二个 block 输出
    patch_features = h[:, 1:, :]   # [B, N, D_vision]
visual_tokens = projector(patch_features)  # [B, N, D_llm]
# 按下游模型的接口插入视觉 token，并设置位置、attention mask 和标签。
```

只有确认序列布局为 `[CLS, REG..., PATCH...]`，才能改为 `h[:,1+num_registers:,:]`；若接口已去掉特殊 token，直接使用返回值。`hidden_states` 常包含 embedding 输出，具体层号含义应查接口；若只使用倒数第二层，未使用的最后一个 block 也不会从这条下游路径获得训练梯度。

## RoPE、2D-RoPE 与 Patch 坐标：精简问答

### RoPE 到底是什么？

**按位置旋转 Q、K 的成对通道，让注意力分数显式包含相对位置。** 对某一对通道，位置 p 对应旋转角 `p×θ`；不同通道对使用不同频率。旋转不改变该向量的长度。

```text
q′ₘ = R(m)qₘ，k′ₙ = R(n)kₙ
q′ₘᵀk′ₙ = qₘᵀ R(n−m) kₙ
```

关键是位置项转成了位置差 `n−m`；**内积仍取决于内容 q、k，并不是只取决于距离。** 标准频率常写成 `θⱼ = base^(−2j/d)`，角度以弧度计。具体 base、旋转维数和坐标缩放依模型而定，不能统一背成“最后一对固定转 0.0001 弧度”。[RoFormer 原论文](https://arxiv.org/abs/2104.09864)

### 1D 和 2D 分别用在哪，什么时候加？

**1D-RoPE** 用一个序列位置 p，常见于文本；**轴向 2D-RoPE** 用图像网格坐标 `(x,y)`，将每个注意力头参与旋转的通道分成两组，分别按 x、y 旋转。这是常见二维实现，不是所有二维位置编码的唯一定义。

两者通常都在采用 RoPE 的每层 attention 内，**线性投影得到 Q、K 后，计算 QKᵀ 前**应用；V 通常不旋转：

```text
当前层特征 → Q、K、V → 按坐标旋转 Q、K → softmax(QKᵀ/√d)V
```

每层旋转的是该层新算出的 Q、K，不是在上一层已经旋转的 Q、K 上继续累积角度。这样每层的注意力都有明确的位置关系；不能解释成“加法位置编码经过深层一定会被遗忘”。是否还叠加绝对位置编码属于架构选择，采用 RoPE 不等于必然删掉所有其他位置编码。

### x、y 怎样跟着每个 patch？

**靠序列索引与坐标表对齐，不是给特征额外加两列。** 若网格为 `Hₚ×Wₚ`，按行展平后，第 i 个 patch 对应 `y=i//Wₚ、x=i%Wₚ`：

```python
patch_tokens = feature_map.flatten(2).transpose(1, 2)
y, x = torch.meshgrid(torch.arange(Hp), torch.arange(Wp), indexing="ij")
coords = torch.stack((x, y), dim=-1).reshape(-1, 2)
# patch_tokens[:, i] 与 coords[i] 始终对应
```

普通 ViT 中 token 槽位保持不变，特征经过 attention 会混入其他位置的信息，但该槽位仍对应原来的网格位置。同一网格可复用坐标或 sin/cos 缓存；如果重排、裁剪、合并或下采样 token，就必须同步维护位置关系。不同分辨率不是坐标变化的唯一原因。

上面是整数坐标示例。DINOv3 使用归一化的 patch 中心坐标，还支持训练时坐标平移、扰动和缩放，因此不能把它的实际角度直接理解为“列号乘固定一弧度”。[DINOv3 坐标实现](https://github.com/facebookresearch/dinov3/blob/main/dinov3/layers/rope_position_encoding.py)

### CLS、Register、文本和视频怎么办？

DINOv3 的实现对 patch 的 Q、K 应用旋转，保留前缀 token 不旋转；这是具体实现规则。**不旋转不等于完全没有位置偏好**：它们仍与旋转后的 patch 交互，也会学习内容相关的注意力。[DINOv3 attention 实现](https://github.com/facebookresearch/dinov3/blob/main/dinov3/layers/attention.py)

视觉编码器里的 2D-RoPE，与多模态语言模型里的 M-RoPE 是两个层面的设计。以 Qwen2-VL 为例，M-RoPE 分配时间、高度、宽度三个位置分量：文本的三个位置编号相同，表现为一维位置；图像使用空间位置，视频再加入时间变化。不能笼统说所有 VLM 都是“文本单独 1D，图像单独 2D”。[Qwen2-VL 原论文](https://arxiv.org/html/2409.12191v2)

### 还有哪几个地方容易说错？

- **无位置的全局 self-attention 是排列等变，不是输出完全不变：** 输入 token 重排，输出也相应重排；它无法仅凭序列槽位辨别原来的二维布局。这里假设没有位置相关 mask 或其他空间结构。
- **卷积有局部拓扑，但不是自带绝对坐标：** 卷积核区分邻域相对偏移，一般不需要显式坐标；需要绝对位置的任务仍可额外加入坐标信息。
- **RoPE 不保证任意分辨率都准确：** 可生成新位置的旋转，不代表训练分布外的尺度与长宽比自动泛化；坐标归一化、频率、训练尺度与 token 数都影响结果。
- **特征不是永远“纯内容”：** 虽然坐标表独立存放，但 attention 的输出已经融合了受位置影响的信息。

**一句话复述：** RoPE 在 attention 内按位置旋转 Q、K；1D 用序列编号，轴向 2D 用行列坐标；坐标通过 token 索引与独立位置表保持对应，层间复用，token 布局变化时同步更新。

## 原始资料

- [CLIP：Learning Transferable Visual Models From Natural Language Supervision](https://proceedings.mlr.press/v139/radford21a.html)——全局图文对比训练。
- [CLIP 官方实现](https://github.com/openai/CLIP/blob/main/clip/model.py)——查看 `ResidualAttentionBlock` 与 `VisionTransformer.forward` 的 CLS 读取路径。
- [Sigmoid Loss for Language Image Pre-Training](https://arxiv.org/abs/2303.15343)——原始 SigLIP 的配对损失。
- [ClearCLIP](https://arxiv.org/html/2407.12442v1)——局部可区分性、残差与末层改造的实证分析。
- [SigLIP 2](https://arxiv.org/html/2502.14786v1)——MAP 架构与局部特征训练目标。
