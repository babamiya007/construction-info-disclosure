const materials = [
  {
    name: "施工单位安全生产许可证",
    category: "active",
    scope: "核发、暂扣、吊销结果及企业名单可查；证书编号、等级、有效期公开。",
    basis: "《政府信息公开条例》第20条第(五)项；《安全生产许可证条例》第10条；建设部令第128号第17条。",
    reason: "许可证申报底稿（安全生产条件证明、应急预案、人员明细等）涉及经营信息与个人信息，不公开。"
  },
  {
    name: "安全生产监督检查记录",
    category: "mixed",
    scope: "监督检查情况、行政处罚决定主动公开；原始检查记录、隐患清单、执法笔录不公开。",
    basis: "《政府信息公开条例》第20条第(十三)项、第16条第2款；国办发〔2017〕94号“质量安全监督信息”。",
    reason: "现场记录属过程性信息及行政执法案卷信息；涉及重大隐患细节可能危及公共安全（第14条）。"
  },
  {
    name: "质量监督检查记录",
    category: "mixed",
    scope: "监督机构及联系方式、质量安全行政处罚主动公开；监督报告、监督计划、检查记录一般不公开。",
    basis: "《政府信息公开条例》第20条第(十三)项、第16条第2款；国办发〔2017〕94号。",
    reason: "工程质量监督报告系提交备案机关的内部监督文件，实践中多被认定为执法案卷或过程性信息。"
  },
  {
    name: "消防验收意见书",
    category: "mixed",
    scope: "验收合格/不合格意见、文号、时间由各地住建部门定期公示；意见书全文依申请、可区分处理。",
    basis: "《政府信息公开条例》第20条第(五)项；住建部令第51号（2023年第58号令修正）第27—32条。",
    reason: "全文含消防设计、设施参数、图纸引用，可能涉及商业秘密与技术秘密（第15条）。"
  },
  {
    name: "消防备案文件",
    category: "mixed",
    scope: "备案编号、备案时间、是否列为抽查对象、抽查结果应向社会公示；备案表及附件不主动公开。",
    basis: "住建部令第51号（2023年修正）第38、39条：“双随机、一公开”，检查结果向社会公示。",
    reason: "消防验收备案表、竣工验收报告、竣工图纸系建设单位提交材料，全文依申请且常因第三方不同意而不予公开。"
  },
  {
    name: "施工合同",
    category: "apply",
    scope: "重大建设项目的“合同订立及履行情况”可主动公开非涉密要素；合同全文依申请，实践中常被拒绝。",
    basis: "国办发〔2017〕94号“招标投标信息”；《政府信息公开条例》第15、32条。",
    reason: "合同价款、合作方式、保密条款构成商业秘密，须征求第三方意见；且2018年起施工合同备案已取消（住建部令第43号），机关可能并未保存。"
  },
  {
    name: "监理合同",
    category: "apply",
    scope: "同施工合同：非涉密要素可主动公开，全文依申请且常被拒。",
    basis: "国办发〔2017〕94号；《政府信息公开条例》第15、32条；住建部令第42号取消监理合同作为施工许可前置材料。",
    reason: "涉及第三方商业秘密与保密条款；第三方不同意且有合理理由的，不予公开。"
  },
  {
    name: "施工单位资质证书",
    category: "active",
    scope: "资质许可决定、证书编号、等级、有效期通过住建部门平台向社会公开、可查询。",
    basis: "《建筑业企业资质管理规定》（建设部令第22号）第16条：资质许可机关应及时公开许可决定并提供查询。",
    reason: "资质申报材料（注册人员、业绩、技术装备明细）涉及个人信息与经营信息，不公开。"
  },
  {
    name: "监理单位资质证书",
    category: "active",
    scope: "资质审批结果公告、信用档案信息向社会公示，公众有权查阅。",
    basis: "《工程监理企业资质管理规定》第9条（作出决定之日起10日内公告）、第26条（信用档案向社会公示）。",
    reason: "资质申报材料中的人员证书、业绩证明等涉及个人隐私与商业秘密，不公开。"
  },
  {
    name: "施工图设计文件审查合格书",
    category: "apply",
    scope: "审查合格情况报住建部门备案，备案结果可依申请获取；部分地方主动公示备案信息；合格书全文及图纸不公开。",
    basis: "《房屋建筑和市政基础设施工程施工图设计文件审查管理办法》（住建部令第13号）第13条：审查机构出具合格书后5个工作日内报备案。",
    reason: "合格书由审查机构（企业）出具，非行政机关作出的行政许可决定；全套施工图涉知识产权、商业秘密及公共安全。"
  },
  {
    name: "竣工验收备案表",
    category: "mixed",
    scope: "验收时间、工程质量验收结果、备案时间、编号、备案部门、交付使用时间主动公开；表格全文依申请、遮盖后提供。",
    basis: "《政府信息公开条例》第20条第(十)项；国办发〔2017〕94号“竣工有关信息”；《竣工验收备案管理办法》第6条。",
    reason: "表内验收人员签字、身份证号、联系方式、工程造价等属个人隐私或商业秘密，可区分处理后遮盖。"
  },
  {
    name: "质量监督和安全生产监督手续办理情况",
    category: "mixed",
    scope: "监督机构及其联系方式、行政处罚情况主动公开；登记编号、办结结果依申请或按地方目录主动公开。",
    basis: "国办发〔2017〕94号“质量安全监督信息”；《政府信息公开条例》第16条、第27条。",
    reason: "受理流转记录、内部审查意见属内部事务信息或过程性信息，可以不予公开。"
  }
];

const labels = { active: "主动公开", apply: "依申请", mixed: "部分公开" };
const cards = document.getElementById("cards");
const search = document.getElementById("search");
const count = document.getElementById("result-count");
const empty = document.getElementById("empty");
const filters = Array.from(document.querySelectorAll(".filter"));
let currentFilter = "all";

function render() {
  const term = search.value.trim().toLowerCase();
  const list = materials.filter(item => {
    const matchFilter = currentFilter === "all" || item.category === currentFilter;
    const haystack = (item.name + item.scope + item.basis + item.reason).toLowerCase();
    return matchFilter && (!term || haystack.includes(term));
  });

  cards.innerHTML = list.map(item => `
    <article class="card">
      <div class="card-head">
        <h3>${item.name}</h3>
        <span class="badge ${item.category}">${labels[item.category]}</span>
      </div>
      <dl>
        <dt>公开范围</dt><dd>${item.scope}</dd>
        <dt>主要依据</dt><dd>${item.basis}</dd>
        <dt>限制理由</dt><dd>${item.reason}</dd>
      </dl>
    </article>
  `).join("");

  count.textContent = `共 ${list.length} 项材料`;
  empty.hidden = list.length !== 0;
}

search.addEventListener("input", render);
filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("is-active"));
    button.classList.add("is-active");
    currentFilter = button.dataset.filter;
    render();
  });
});

const materialSelect = document.getElementById("letter-material");
materials.forEach(item => {
  const option = document.createElement("option");
  option.value = item.name;
  option.textContent = item.name;
  materialSelect.appendChild(option);
});

const letterOutput = document.getElementById("letter-output");
function buildLetter() {
  const name = materialSelect.value;
  const agency = document.getElementById("letter-agency").value.trim() || "××行政机关";
  const project = document.getElementById("letter-project").value.trim() || "××项目";
  const item = materials.find(m => m.name === name);
  letterOutput.value = [
    `${agency}：`,
    `　　本人（本单位）因了解${project}的建设及验收情况，现依据《中华人民共和国政府信息公开条例》第二十七条，申请公开以下政府信息：`,
    `　　一、信息名称：${project}相关的「${name}」；`,
    `　　二、信息描述：${item ? item.scope : "该项目对应的上述材料"}`,
    `　　三、提供形式：纸质复印件邮寄，或电子文档发送至本人指定邮箱。`,
    `　　如该信息中含有不应公开的内容，请依据《条例》第三十七条作区分处理后提供可以公开的部分，并对不予公开部分说明理由。`,
    `　　申请人：____________　　联系方式：____________　　日期：____年__月__日`
  ].join("\n");
}

["letter-material", "letter-agency", "letter-project"].forEach(id => {
  document.getElementById(id).addEventListener("input", buildLetter);
  document.getElementById(id).addEventListener("change", buildLetter);
});

document.getElementById("copy-letter").addEventListener("click", async () => {
  const text = letterOutput.value;
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    letterOutput.select();
    document.execCommand("copy");
  }
  const status = document.getElementById("copy-status");
  status.textContent = "已复制，可直接粘贴。";
  setTimeout(() => { status.textContent = ""; }, 2500);
});

render();
buildLetter();
