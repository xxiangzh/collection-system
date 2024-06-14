const { compile } = require('vue-template-compiler');
const parser = require('@babel/parser');

function getMatchContent(str = '', s1 = '<div', s2 = '</div>', sc = '<div class="operate-button">') {
  let temp = str;
  const { index: startIndex } = temp.match(sc) ?? {};
  if (startIndex == null) return;
  temp = temp.slice(startIndex + sc.length);
  let endIndex = startIndex + sc.length;
  const arr = [sc];
  while (arr.length) {
    const { 0: ss, index: i } = temp.match(new RegExp(`(${s1}|${s2})`));
    if (ss === s1) {
      arr.push(ss);
    } else {
      arr.pop();
    }
    endIndex += i + ss.length;
    temp = temp.slice(i + ss.length);
  }
  return str.slice(startIndex, endIndex);
}

function expVal(val) {
  let body;
  try {
    body = parser.parse(val).program.body;
  } catch (e) {
    try {
      body = parser.parse(`(${val})`).program.body;
    } catch (error) {
      error;
    }
  }
  if (body?.length === 1 && ['FunctionExpression', 'ArrowFunctionExpression', 'Identifier'].includes(body[0].expression?.type)) {
    return val;
  }
  return `()=>{${val}}`;
}
function keyVal(key, val) {
  if (key === 'v-permission') {
    return `permission:${val}`;
  }
  if (key === 'v-show') {
    return `show:${val}`;
  }
  if (key === '@click') {
    return `click:${expVal(val)}`;
  }
  if (key.startsWith(':') || key.startsWith('v-on:')) {
    return `${key.replace(/^[\:|v\-on\:]/, '')}:${val}`;
  }
  return `${key}:'${val}'`;
}
function getButton(item) {
  const text = item.children?.[0]?.text;
  const res = [
    keyVal('name', text),
    ...item.attrsList?.map(({ name, value }) => {
      return keyVal(name, value);
    }),
  ];
  if (text?.includes('下载')) {
    res.push(keyVal('group', 'download'));
  }
  if (text?.includes('导入')) {
    res.push(keyVal('group', 'upload'));
  }
  if (text?.includes('导出')) {
    res.push(keyVal('group', 'export'));
  }
  if (text?.includes('打印')) {
    res.push(keyVal('group', 'print'));
  }
  if (item.if) {
    res.push(keyVal('v-show', item.if));
  }
  return res;
}

function getResult(str) {
  const {
    ast: { children },
  } = compile(str);
  const res = children
    .map((item) => {
      const attrsStringList = [];
      if (item.tag === 'el-button') {
        attrsStringList.push(...getButton(item));
      }
      if (item.tag === 'el-upload') {
        attrsStringList.push(...getButton(item.children[0]));
        if (item.attrsMap[':http-request']) {
          attrsStringList.push(keyVal('@click', item.attrsMap[':http-request']));
        }
      }
      return attrsStringList?.filter(Boolean).length && `{${attrsStringList.join(',')}}`;
    })
    .filter(Boolean)
    .join(',\n        ');
  return res;
}

function replaceResult(str) {
  if (str.includes('elm-buttons')) {
    throw new Error('该文件已经被替换过了');
  }

  const replaceStr = getMatchContent(str);
  if (replaceStr) {
    const result = getResult(replaceStr);
    if (!result) {
      return str;
    }
    return str.replace(
      replaceStr,
      `<div class="operate-button">
    ${`<elm-buttons
      :groupOptions="{}"
      :buttons="[
        ${result}
      ]"
    >
    </elm-buttons>`}
  </div>
  <!-- ${replaceStr.replace(/(<!--|-->)/g, '')} -->`
    );
  }
  return str;
}

const fs = require('fs');
const path = require('path');

const dirPath = path.resolve('./src/views');

function traverseDir(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const filePath = path.join(dir, file);
    const isDirectory = fs.statSync(filePath).isDirectory();

    if (isDirectory) {
      traverseDir(filePath);
    } else if (filePath.endsWith('Operation.vue')) {
      try {
        const content = fs.readFileSync(filePath, 'utf-8');
        const replaceContent = replaceResult(content);
        if (replaceContent) {
          fs.writeFileSync(filePath, replaceContent, 'utf-8');
          console.log(`文件 ${filePath} 已被修改。`);
        }
      } catch (err) {
        console.error(`读取或写文件 ${filePath} 时发生错误：${err}`);
      }
    }
  });
}

const test = false;
if (test) {
  console.log(
    replaceResult(`<template>
  <div class="operate-button">
    <el-button type="primary" v-permission="'METER_INIT'" @click="$emit('action', 'monthMeter')">分摊抄表</el-button>
    <el-button @click="handleAction('exportTemplate')" v-permission="'DOWNLOAD'" v-if="status === '4'">下载模板</el-button>
    <el-upload
      action="#"
      style="margin: 0 10px"
      :http-request="({ file }) => handleAction('import', file)"
      :show-file-list="false"
      v-if="status === '4'"
    >
      <el-button v-permission="'IMPORT'">导入</el-button>
    </el-upload>
  </div>
</template>`)
  );
} else {
  traverseDir(dirPath);
}
