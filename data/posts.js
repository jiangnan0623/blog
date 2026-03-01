// Blog posts data store
const POSTS = [
  {
    id: 'git-internals',
    title: 'Git 内部原理：从对象到提交',
    date: '2026-02-20',
    tags: ['Git', 'DevOps', '底层原理'],
    tagColors: ['green', 'cyan', 'blue'],
    readTime: '8 min',
    summary: '深入剖析 Git 的三种对象类型（blob、tree、commit），理解 HEAD、refs 与 pack 文件的工作机制，彻底搞清楚 rebase 与 merge 背后发生了什么。',
    content: `## 引言

Git 是每个程序员日常使用的工具，但大多数人只停留在 \`add\`、\`commit\`、\`push\` 的表层操作。本文将深入 Git 的对象数据库，揭示其内部工作机制。

## Git 对象模型

Git 本质上是一个**内容寻址文件系统**，所有数据以对象形式存储在 \`.git/objects\` 目录下。

### Blob 对象

\`\`\`bash
# 手动创建一个 blob 对象
echo 'Hello, Git!' | git hash-object --stdin -w
# 输出: 8ab686eafeb1f44702738c8b0f24f2567c36da6d
\`\`\`

Blob 存储文件的原始内容，与文件名无关：

\`\`\`python
import hashlib
import zlib

def create_blob(content: str) -> str:
    """模拟 Git blob 对象创建"""
    data = content.encode()
    header = f"blob {len(data)}\\0".encode()
    full = header + data
    sha1 = hashlib.sha1(full).hexdigest()
    compressed = zlib.compress(full)
    return sha1, compressed
\`\`\`

### Tree 对象

Tree 对象类似目录，记录文件名与 blob SHA 的映射：

\`\`\`bash
$ git cat-file -p main^{tree}
100644 blob a1b2c3d4  README.md
100644 blob e5f6a7b8  package.json
040000 tree c9d0e1f2  src
\`\`\`

### Commit 对象

\`\`\`bash
$ git cat-file -p HEAD
tree 8f4e3b2a1c9d...
parent 3d7f8e9a0b1c...
author Dev <dev@example.com> 1677721600 +0800
committer Dev <dev@example.com> 1677721600 +0800

feat: add tree object documentation
\`\`\`

## Rebase vs Merge

> **Merge** 保留完整历史，创建一个新的合并提交。
> **Rebase** 重写提交历史，使分支看起来是线性的。

\`\`\`bash
# Merge - 保留分叉历史
git checkout main
git merge feature/login

# Rebase - 重写为线性历史
git checkout feature/login
git rebase main
\`\`\`

## Pack 文件优化

当对象数量增多时，Git 会将松散对象打包：

\`\`\`bash
# 查看 pack 文件
ls .git/objects/pack/
# pack-abc123.idx  pack-abc123.pack

# 手动触发打包
git gc --aggressive
\`\`\`

## 总结

理解 Git 内部原理能帮助你：
- 从任何误操作中恢复数据
- 编写更高效的 Git hooks
- 设计基于内容寻址的存储系统
`
  },
  {
    id: 'rust-ownership',
    title: 'Rust 所有权系统：告别内存泄漏',
    date: '2026-02-15',
    tags: ['Rust', '系统编程', '内存安全'],
    tagColors: ['yellow', 'blue', 'green'],
    readTime: '12 min',
    summary: 'Rust 的所有权、借用与生命周期是它区别于其他语言的核心特性。本文通过大量代码示例，帮你彻底理解这套内存管理体系，无需 GC 也能保证安全。',
    content: `## 为什么需要所有权

C/C++ 中的内存管理问题：

\`\`\`c
// C 中的 use-after-free
char* ptr = malloc(10);
free(ptr);
strcpy(ptr, "danger!"); // 未定义行为！
\`\`\`

Rust 在**编译期**就阻止了此类错误。

## 所有权三规则

1. 每个值都有一个**所有者（owner）**
2. 同时只能有**一个所有者**
3. 所有者**离开作用域**时，值被丢弃

\`\`\`rust
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;          // s1 的所有权移动到 s2
    // println!("{}", s1); // 编译错误！s1 已失效
    println!("{}", s2);   // OK
}
\`\`\`

## 借用与引用

\`\`\`rust
fn calculate_length(s: &String) -> usize {
    s.len() // 只借用，不获取所有权
}

fn main() {
    let s = String::from("hello world");
    let len = calculate_length(&s);
    println!("'{}' 的长度是 {}", s, len); // s 依然有效
}
\`\`\`

### 可变借用规则

\`\`\`rust
let mut s = String::from("hello");

let r1 = &mut s;
// let r2 = &mut s; // 错误！同时只能有一个可变借用

r1.push_str(", world");
println!("{}", r1);
\`\`\`

## 生命周期

\`\`\`rust
// 生命周期注解告诉编译器引用的有效期
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}
\`\`\`

## 智能指针

| 类型 | 用途 |
|------|------|
| \`Box<T>\` | 堆上分配，单一所有权 |
| \`Rc<T>\` | 引用计数，多所有权 |
| \`Arc<T>\` | 线程安全的引用计数 |
| \`RefCell<T>\` | 运行时借用检查 |

\`\`\`rust
use std::rc::Rc;

let a = Rc::new(5);
let b = Rc::clone(&a);
println!("引用计数: {}", Rc::strong_count(&a)); // 2
\`\`\`

## 结语

Rust 的所有权系统是一种**零成本抽象**，在编译期保证内存安全，运行时无额外开销。一旦掌握，你会发现这套思维方式能显著提升代码质量。
`
  },
  {
    id: 'docker-network',
    title: 'Docker 网络模式深度解析',
    date: '2026-02-08',
    tags: ['Docker', 'DevOps', '网络'],
    tagColors: ['blue', 'cyan', 'green'],
    readTime: '10 min',
    summary: '从 bridge、host、overlay 到 macvlan，全面解析 Docker 的五种网络驱动，并附实战配置示例，帮助你构建安全高效的容器化网络架构。',
    content: `## Docker 网络驱动概览

\`\`\`bash
$ docker network ls
NETWORK ID     NAME      DRIVER    SCOPE
abc123def456   bridge    bridge    local
xyz789uvw012   host      host      local
mno345pqr678   none      null      local
\`\`\`

## Bridge 网络（默认）

Bridge 是最常用的网络模式，容器通过虚拟网桥 \`docker0\` 互联。

\`\`\`bash
# 创建自定义 bridge 网络
docker network create --driver bridge \\
  --subnet 172.20.0.0/16 \\
  --ip-range 172.20.240.0/20 \\
  my-network

# 指定 IP 启动容器
docker run -d --network my-network \\
  --ip 172.20.240.10 \\
  --name web nginx
\`\`\`

## Host 网络

容器直接使用宿主机网络栈，性能最高但隔离性最差：

\`\`\`bash
docker run -d --network host nginx
# 直接访问宿主机 80 端口，无需端口映射
\`\`\`

## Overlay 网络（Swarm/K8s）

跨宿主机容器通信，底层基于 VXLAN：

\`\`\`yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    image: my-api
    networks:
      - backend
  db:
    image: postgres:15
    networks:
      - backend

networks:
  backend:
    driver: overlay
    attachable: true
\`\`\`

## iptables 原理

Docker 通过操作 iptables 实现端口映射：

\`\`\`bash
# 查看 Docker 添加的 iptables 规则
iptables -t nat -L DOCKER -n --line-numbers

# 示例输出：
# DNAT  tcp  --  0.0.0.0/0  0.0.0.0/0
#       tcp dpt:8080 to:172.17.0.2:80
\`\`\`

## 实战：微服务网络隔离

\`\`\`bash
# 前端网络（公开）
docker network create frontend

# 后端网络（内部）
docker network create --internal backend

# Nginx 连接两个网络
docker network connect backend nginx-proxy

# 数据库只在后端网络
docker run -d --network backend \\
  --name postgres postgres:15
\`\`\`

## 网络排查命令

\`\`\`bash
# 查看容器网络详情
docker inspect <container> | jq '.[0].NetworkSettings'

# 进入容器网络命名空间调试
docker exec -it <container> sh
> ping 8.8.8.8
> netstat -tulpn
\`\`\`
`
  },
  {
    id: 'react-performance',
    title: 'React 性能优化：从原理到实战',
    date: '2026-01-28',
    tags: ['React', 'JavaScript', '性能'],
    tagColors: ['cyan', 'yellow', 'blue'],
    readTime: '15 min',
    summary: '深入 React Fiber 架构，理解 reconciliation 算法，掌握 memo、useMemo、useCallback、虚拟列表、代码分割等性能优化手段，让应用丝滑流畅。',
    content: `## React Fiber 架构

React 16 引入的 Fiber 是一种可中断的协调算法：

\`\`\`
Fiber Node 结构：
{
  type,        // 组件类型
  stateNode,   // DOM 节点 / 组件实例
  child,       // 第一个子 Fiber
  sibling,     // 下一个兄弟 Fiber
  return,      // 父 Fiber
  effectTag,   // 副作用标记
  lanes,       // 优先级
}
\`\`\`

## useMemo 与 useCallback

\`\`\`jsx
// 错误用法 - 每次渲染都创建新对象
const options = { color: 'red', size: 'lg' };

// 正确用法 - 依赖不变时复用
const options = useMemo(() => ({
  color: 'red',
  size: 'lg'
}), []); // 空依赖 = 只计算一次

// 回调函数稳定性
const handleClick = useCallback(() => {
  dispatch({ type: 'INCREMENT' });
}, [dispatch]);
\`\`\`

## React.memo 深比较

\`\`\`jsx
const ExpensiveChild = React.memo(({ data, onAction }) => {
  return <div>{/* 复杂渲染 */}</div>;
}, (prevProps, nextProps) => {
  // 返回 true 表示跳过重渲染
  return prevProps.data.id === nextProps.data.id;
});
\`\`\`

## 虚拟列表

\`\`\`jsx
import { FixedSizeList } from 'react-window';

function VirtualList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  );

  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={48}
    >
      {Row}
    </FixedSizeList>
  );
}
\`\`\`

## 代码分割

\`\`\`jsx
const LazyDashboard = React.lazy(() =>
  import('./Dashboard')
);

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <LazyDashboard />
    </Suspense>
  );
}
\`\`\`

## 性能分析工具

\`\`\`bash
# 生产构建分析
npx react-scripts build
npx source-map-explorer 'build/static/js/*.js'

# Chrome DevTools
# Performance 面板 -> 录制 -> 分析 Flame Chart
\`\`\`
`
  },
  {
    id: 'linux-process',
    title: 'Linux 进程调度：完全公平调度器(CFS)',
    date: '2026-01-15',
    tags: ['Linux', '操作系统', '内核'],
    tagColors: ['green', 'yellow', 'purple'],
    readTime: '11 min',
    summary: '深入解析 Linux 内核的 CFS 调度算法，理解 vruntime、红黑树、调度组等核心概念，探讨实时进程与普通进程的调度策略差异。',
    content: `## CFS 核心思想

完全公平调度器(Completely Fair Scheduler)使用**虚拟运行时间(vruntime)**保证公平性。

\`\`\`c
// kernel/sched/fair.c - vruntime 更新
static void update_curr(struct cfs_rq *cfs_rq) {
    struct sched_entity *curr = cfs_rq->curr;
    u64 delta_exec = now - curr->exec_start;
    
    // vruntime 按权重调整：低优先级增长更快
    curr->vruntime += calc_delta_fair(delta_exec, curr);
}
\`\`\`

## 红黑树调度队列

CFS 将所有可运行进程存入红黑树，vruntime 最小的进程在最左节点：

\`\`\`
        [vruntime=100]
       /               \\
  [v=80]           [v=120]
  /    \\           /     \\
[v=70] [v=90] [v=110] [v=130]
  ^
  下一个被调度的进程
\`\`\`

## 进程优先级

\`\`\`bash
# 查看进程 nice 值
ps -eo pid,ni,comm | head -20

# 修改优先级（-20 最高，19 最低）
nice -n -5 ./my-program    # 启动时设置
renice -n 10 -p 12345      # 运行时修改
\`\`\`

## 调度策略

\`\`\`bash
# 查看调度策略
chrt -p <pid>

# 设置为实时 FIFO 策略
chrt -f -p 99 <pid>

# 常见策略：
# SCHED_NORMAL  - 普通进程（CFS）
# SCHED_FIFO    - 实时先进先出
# SCHED_RR      - 实时轮转
# SCHED_BATCH   - 批处理
# SCHED_IDLE    - 空闲
\`\`\`

## cgroups 调度组

\`\`\`bash
# 创建 CPU 资源组
mkdir /sys/fs/cgroup/cpu/mygroup

# 设置 CPU 份额（默认 1024）
echo 512 > /sys/fs/cgroup/cpu/mygroup/cpu.shares

# 将进程加入组
echo $PID > /sys/fs/cgroup/cpu/mygroup/tasks
\`\`\`

## 排查 CPU 调度问题

\`\`\`bash
# 查看运行队列长度（超过 CPU 核数表示过载）
vmstat 1 | awk '{print $1, $2}'

# 追踪调度延迟
perf sched record -a sleep 5
perf sched latency

# ftrace 追踪调度事件
echo 1 > /sys/kernel/debug/tracing/events/sched/enable
cat /sys/kernel/debug/tracing/trace
\`\`\`
`
  },
  {
    id: 'typescript-advanced',
    title: 'TypeScript 高级类型体操',
    date: '2026-01-05',
    tags: ['TypeScript', 'JavaScript', '前端'],
    tagColors: ['blue', 'yellow', 'cyan'],
    readTime: '14 min',
    summary: '掌握 TypeScript 条件类型、infer、映射类型、模板字面量类型等高级特性，通过实际工程场景练习类型体操，让类型系统为你的代码提供最强保护。',
    content: `## 条件类型

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<'hello'>;  // true
type B = IsString<42>;       // false

// 分布式条件类型
type ToArray<T> = T extends any ? T[] : never;
type StrOrNumArray = ToArray<string | number>;
// string[] | number[]
\`\`\`

## infer 推断

\`\`\`typescript
// 提取函数返回类型
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// 提取 Promise 内部类型
type Awaited<T> = T extends Promise<infer U> ? Awaited<U> : T;

// 提取数组元素类型
type ElementOf<T> = T extends (infer E)[] ? E : never;
type Elem = ElementOf<string[]>; // string
\`\`\`

## 映射类型

\`\`\`typescript
// 将所有属性变为可选
type Partial<T> = { [K in keyof T]?: T[K] };

// 深度 Readonly
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepReadonly<T[K]>
    : T[K];
};

// 按条件过滤属性
type PickByValue<T, V> = {
  [K in keyof T as T[K] extends V ? K : never]: T[K]
};

interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

type StringProps = PickByValue<User, string>;
// { name: string; email: string }
\`\`\`

## 模板字面量类型

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type ClickEvent = EventName<'click'>; // 'onClick'

// 自动生成 getter/setter
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K]
};

type Setters<T> = {
  [K in keyof T as \`set\${Capitalize<string & K>}\`]: (val: T[K]) => void
};
\`\`\`

## 实战：类型安全的 EventEmitter

\`\`\`typescript
type EventMap = {
  login: { userId: string; timestamp: number };
  logout: { userId: string };
  error: { code: number; message: string };
};

class TypedEmitter<Events extends Record<string, any>> {
  on<K extends keyof Events>(
    event: K,
    handler: (data: Events[K]) => void
  ): void {
    // 实现...
  }

  emit<K extends keyof Events>(
    event: K,
    data: Events[K]
  ): void {
    // 实现...
  }
}

const emitter = new TypedEmitter<EventMap>();
emitter.on('login', ({ userId }) => console.log(userId));
emitter.emit('login', { userId: 'u001', timestamp: Date.now() });
\`\`\`
`
  }
];

// 获取所有标签
function getAllTags() {
  const tagSet = new Set();
  POSTS.forEach(post => post.tags.forEach(tag => tagSet.add(tag)));
  return Array.from(tagSet);
}

// 按 ID 获取文章
function getPostById(id) {
  return POSTS.find(post => post.id === id);
}

// 获取近期文章
function getRecentPosts(count = 3) {
  return POSTS.slice(0, count);
}

// 搜索文章
function searchPosts(query) {
  const q = query.toLowerCase();
  return POSTS.filter(post =>
    post.title.toLowerCase().includes(q) ||
    post.summary.toLowerCase().includes(q) ||
    post.tags.some(tag => tag.toLowerCase().includes(q))
  );
}

// 按标签过滤
function filterByTag(tag) {
  return POSTS.filter(post => post.tags.includes(tag));
}
