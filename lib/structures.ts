export type FileNode = {
  type: "file";
  name: string;
  content?: string;
};

export type DirNode = {
  type: "dir";
  name: string;
  children: Node[];
};

export type Node = FileNode | DirNode;

export type Variant = {
  id: string;
  label: string;
  blurb: string;
  extra: string[]; // human-readable list of what this variant adds
};

export type Stack = {
  id: string;
  name: string;
  tagline: string;
  language: string;
  variants: Variant[];
  buildTree: (variantId: string) => Node;
};

const dir = (name: string, children: Node[]): DirNode => ({ type: "dir", name, children });
const file = (name: string, content = ""): FileNode => ({ type: "file", name, content });

// ---------- FLUTTER ----------
const flutter: Stack = {
  id: "flutter",
  name: "Flutter",
  tagline: "Screens hold state, services talk HTTP, controllers handle navigation",
  language: "dart",
  variants: [
    {
      id: "standard",
      label: "Standard",
      blurb: "Provider + GoRouter, offline-ready by default",
      extra: [],
    },
    {
      id: "full",
      label: "Standard + Testing & CI",
      blurb: "Adds widget/unit test scaffolding and GitHub Actions",
      extra: ["test/ folder with example widget + unit tests", ".github/workflows/ci.yml running flutter analyze + test"],
    },
  ],
  buildTree: (variantId) => {
    const children: Node[] = [
      file("pubspec.yaml", pubspecYaml),
      file("analysis_options.yaml", analysisOptions),
      file("README.md", "# Flutter App\n\nGenerated with the Project Structure Generator.\n\n## Architecture\n\n- **screens/** hold local UI state\n- **services/** own HTTP/IO calls (Dio)\n- **controllers/** own navigation + cross-screen logic (Provider)\n- **models/** are plain Dart data classes\n"),
      dir("lib", [
        file("main.dart", flutterMain),
        file("app.dart", flutterApp),
        dir("core", [
          dir("constants", [file("api_constants.dart", "class ApiConstants {\n  static const baseUrl = String.fromEnvironment('API_BASE_URL', defaultValue: 'http://localhost:8080');\n}\n")]),
          dir("theme", [file("app_theme.dart", "import 'package:flutter/material.dart';\n\nclass AppTheme {\n  static ThemeData light() {\n    return ThemeData(useMaterial3: true, colorSchemeSeed: Colors.indigo);\n  }\n}\n")]),
          dir("utils", [file("result.dart", "sealed class Result<T> {\n  const Result();\n}\n\nclass Success<T> extends Result<T> {\n  final T data;\n  const Success(this.data);\n}\n\nclass Failure<T> extends Result<T> {\n  final String message;\n  const Failure(this.message);\n}\n")]),
        ]),
        dir("models", [file("user_model.dart", "class UserModel {\n  final String id;\n  final String name;\n  final String email;\n\n  UserModel({required this.id, required this.name, required this.email});\n\n  factory UserModel.fromJson(Map<String, dynamic> json) => UserModel(\n        id: json['id'],\n        name: json['name'],\n        email: json['email'],\n      );\n}\n")]),
        dir("services", [
          file("api_client.dart", "import 'package:dio/dio.dart';\nimport '../core/constants/api_constants.dart';\n\nclass ApiClient {\n  final Dio dio = Dio(BaseOptions(baseUrl: ApiConstants.baseUrl));\n}\n"),
          file("auth_service.dart", "import 'api_client.dart';\nimport '../models/user_model.dart';\n\nclass AuthService {\n  final ApiClient _client;\n  AuthService(this._client);\n\n  Future<UserModel> login(String email, String password) async {\n    final res = await _client.dio.post('/auth/login', data: {\n      'email': email,\n      'password': password,\n    });\n    return UserModel.fromJson(res.data);\n  }\n}\n"),
          file("sync_service.dart", "// Timestamp-based offline sync against local SQLite (sqflite).\nclass SyncService {\n  Future<void> pullChanges() async {\n    // TODO: diff local sqflite rows against /sync?since=<timestamp>\n  }\n}\n"),
        ]),
        dir("controllers", [file("auth_controller.dart", "import 'package:flutter/foundation.dart';\nimport '../services/auth_service.dart';\nimport '../models/user_model.dart';\n\nclass AuthController extends ChangeNotifier {\n  final AuthService _authService;\n  AuthController(this._authService);\n\n  UserModel? currentUser;\n  bool isLoading = false;\n\n  Future<void> login(String email, String password) async {\n    isLoading = true;\n    notifyListeners();\n    try {\n      currentUser = await _authService.login(email, password);\n    } finally {\n      isLoading = false;\n      notifyListeners();\n    }\n  }\n}\n")]),
        dir("screens", [
          dir("auth", [file("login_screen.dart", "import 'package:flutter/material.dart';\n\nclass LoginScreen extends StatefulWidget {\n  const LoginScreen({super.key});\n\n  @override\n  State<LoginScreen> createState() => _LoginScreenState();\n}\n\nclass _LoginScreenState extends State<LoginScreen> {\n  @override\n  Widget build(BuildContext context) {\n    return const Scaffold(body: Center(child: Text('Login')));\n  }\n}\n")]),
          dir("home", [file("home_screen.dart", "import 'package:flutter/material.dart';\n\nclass HomeScreen extends StatelessWidget {\n  const HomeScreen({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const Scaffold(body: Center(child: Text('Home')));\n  }\n}\n")]),
        ]),
        dir("widgets", [file("primary_button.dart", "import 'package:flutter/material.dart';\n\nclass PrimaryButton extends StatelessWidget {\n  final String label;\n  final VoidCallback onPressed;\n  const PrimaryButton({super.key, required this.label, required this.onPressed});\n\n  @override\n  Widget build(BuildContext context) {\n    return FilledButton(onPressed: onPressed, child: Text(label));\n  }\n}\n")]),
        dir("routes", [file("app_router.dart", "import 'package:go_router/go_router.dart';\nimport '../screens/auth/login_screen.dart';\nimport '../screens/home/home_screen.dart';\n\nfinal appRouter = GoRouter(routes: [\n  GoRoute(path: '/', builder: (context, state) => const LoginScreen()),\n  GoRoute(path: '/home', builder: (context, state) => const HomeScreen()),\n]);\n")]),
      ]),
    ];

    if (variantId === "full") {
      children.push(
        dir("test", [
          dir("widgets", [file("primary_button_test.dart", "import 'package:flutter_test/flutter_test.dart';\n\nvoid main() {\n  testWidgets('renders label', (tester) async {\n    // TODO: pump PrimaryButton and expect label text\n  });\n}\n")]),
          dir("services", [file("auth_service_test.dart", "import 'package:flutter_test/flutter_test.dart';\n\nvoid main() {\n  test('login returns a UserModel on 200', () {\n    // TODO: mock Dio and assert parsing\n  });\n}\n")]),
        ]),
        dir(".github", [dir("workflows", [file("ci.yml", "name: CI\non: [push, pull_request]\njobs:\n  analyze-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: subosito/flutter-action@v2\n        with:\n          flutter-version: '3.24.x'\n      - run: flutter pub get\n      - run: flutter analyze\n      - run: flutter test\n")])])
      );
    }

    return dir("root", children);
  },
};

const pubspecYaml = `name: app
description: Generated Flutter app
publish_to: 'none'
version: 0.1.0

environment:
  sdk: '>=3.3.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  provider: ^6.1.2
  go_router: ^14.2.0
  dio: ^5.5.0
  shared_preferences: ^2.2.3
  sqflite: ^2.3.3

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^4.0.0

flutter:
  uses-material-design: true
`;

const analysisOptions = `include: package:flutter_lints/flutter.yaml

linter:
  rules:
    prefer_const_constructors: true
    avoid_print: true
`;

const flutterMain = `import 'package:flutter/material.dart';
import 'app.dart';

void main() {
  runApp(const App());
}
`;

const flutterApp = `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'controllers/auth_controller.dart';
import 'services/api_client.dart';
import 'services/auth_service.dart';
import 'core/theme/app_theme.dart';
import 'routes/app_router.dart';

class App extends StatelessWidget {
  const App({super.key});

  @override
  Widget build(BuildContext context) {
    final apiClient = ApiClient();
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(
          create: (_) => AuthController(AuthService(apiClient)),
        ),
      ],
      child: MaterialApp.router(
        title: 'App',
        theme: AppTheme.light(),
        routerConfig: appRouter,
      ),
    );
  }
}
`;

// ---------- SPRING BOOT ----------
const springBoot: Stack = {
  id: "spring-boot",
  name: "Spring Boot",
  tagline: "Layered architecture — controller, service, repository, entity, DTO",
  language: "java",
  variants: [
    { id: "standard", label: "Standard", blurb: "Layered MVC with JWT auth and DTOs", extra: [] },
    {
      id: "full",
      label: "Standard + Testing & CI",
      blurb: "Adds JUnit/Mockito tests, Testcontainers, Docker, GitHub Actions",
      extra: ["src/test with @WebMvcTest + @DataJpaTest examples", "Dockerfile (multi-stage)", ".github/workflows/ci.yml"],
    },
  ],
  buildTree: (variantId) => {
    const base = "src/main/java/com/example/app";
    const children: Node[] = [
      file("pom.xml", pomXml),
      file("README.md", "# Spring Boot API\n\nLayered architecture: controller -> service -> repository -> entity, with DTOs at the boundary so raw entities are never serialized directly (avoids Jackson recursion on bidirectional JPA relationships).\n"),
      dir("src", [
        dir("main", [
          dir("java", [dir("com", [dir("example", [dir("app", [
            file("Application.java", springApplication),
            dir("config", [
              file("SecurityConfig.java", springSecurityConfig),
              file("JacksonConfig.java", "package com.example.app.config;\n\nimport com.fasterxml.jackson.databind.ObjectMapper;\nimport org.springframework.context.annotation.Bean;\nimport org.springframework.context.annotation.Configuration;\n\n@Configuration\npublic class JacksonConfig {\n\n    @Bean\n    public ObjectMapper objectMapper() {\n        // Entities use @JsonIgnoreProperties on bidirectional relations;\n        // DTOs are the default serialization boundary for controllers.\n        return new ObjectMapper();\n    }\n}\n"),
            ]),
            dir("controller", [file("UserController.java", "package com.example.app.controller;\n\nimport com.example.app.dto.UserResponse;\nimport com.example.app.service.UserService;\nimport lombok.RequiredArgsConstructor;\nimport org.springframework.web.bind.annotation.*;\n\nimport java.util.List;\n\n@RestController\n@RequestMapping(\"/api/users\")\n@RequiredArgsConstructor\npublic class UserController {\n\n    private final UserService userService;\n\n    @GetMapping\n    public List<UserResponse> findAll() {\n        return userService.findAll();\n    }\n}\n")]),
            dir("service", [file("UserService.java", "package com.example.app.service;\n\nimport com.example.app.dto.UserResponse;\nimport com.example.app.repository.UserRepository;\nimport lombok.RequiredArgsConstructor;\nimport org.springframework.stereotype.Service;\n\nimport java.util.List;\n\n@Service\n@RequiredArgsConstructor\npublic class UserService {\n\n    private final UserRepository userRepository;\n\n    public List<UserResponse> findAll() {\n        return userRepository.findAll().stream()\n                .map(UserResponse::fromEntity)\n                .toList();\n    }\n}\n")]),
            dir("repository", [file("UserRepository.java", "package com.example.app.repository;\n\nimport com.example.app.entity.User;\nimport org.springframework.data.jpa.repository.JpaRepository;\n\npublic interface UserRepository extends JpaRepository<User, Long> {\n}\n")]),
            dir("entity", [file("User.java", "package com.example.app.entity;\n\nimport com.fasterxml.jackson.annotation.JsonIgnoreProperties;\nimport jakarta.persistence.*;\nimport lombok.Getter;\nimport lombok.Setter;\n\n@Entity\n@Table(name = \"users\")\n@Getter\n@Setter\n@JsonIgnoreProperties({\"password\"})\npublic class User {\n\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n\n    private String name;\n    private String email;\n    private String password;\n}\n")]),
            dir("dto", [file("UserResponse.java", "package com.example.app.dto;\n\nimport com.example.app.entity.User;\n\npublic record UserResponse(Long id, String name, String email) {\n    public static UserResponse fromEntity(User user) {\n        return new UserResponse(user.getId(), user.getName(), user.getEmail());\n    }\n}\n")]),
            dir("exception", [file("GlobalExceptionHandler.java", "package com.example.app.exception;\n\nimport org.springframework.http.HttpStatus;\nimport org.springframework.http.ResponseEntity;\nimport org.springframework.web.bind.annotation.ExceptionHandler;\nimport org.springframework.web.bind.annotation.RestControllerAdvice;\n\n@RestControllerAdvice\npublic class GlobalExceptionHandler {\n\n    @ExceptionHandler(Exception.class)\n    public ResponseEntity<String> handleGeneric(Exception ex) {\n        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ex.getMessage());\n    }\n}\n")]),
          ])])])]),
          dir("resources", [file("application.yml", "spring:\n  datasource:\n    url: jdbc:postgresql://localhost:5432/app\n    username: app\n    password: app\n  jpa:\n    hibernate:\n      ddl-auto: update\n    show-sql: true\n\nserver:\n  port: 8080\n\njwt:\n  secret: change-me\n  expiration-ms: 86400000\n")]),
        ]),
      ]),
    ];

    if (variantId === "full") {
      children.push(
        file("Dockerfile", "FROM eclipse-temurin:21-jdk-alpine AS build\nWORKDIR /app\nCOPY . .\nRUN ./mvnw -q -DskipTests package\n\nFROM eclipse-temurin:21-jre-alpine\nWORKDIR /app\nCOPY --from=build /app/target/*.jar app.jar\nEXPOSE 8080\nENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]\n"),
        dir(".github", [dir("workflows", [file("ci.yml", "name: CI\non: [push, pull_request]\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-java@v4\n        with:\n          distribution: temurin\n          java-version: '21'\n      - run: ./mvnw -B test\n")])]),
        dir("src", [dir("test", [dir("java", [dir("com", [dir("example", [dir("app", [
          dir("controller", [file("UserControllerTest.java", "package com.example.app.controller;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.beans.factory.annotation.Autowired;\nimport org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;\nimport org.springframework.test.web.servlet.MockMvc;\n\nimport static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;\nimport static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;\n\n@WebMvcTest(UserController.class)\nclass UserControllerTest {\n\n    @Autowired\n    private MockMvc mockMvc;\n\n    @Test\n    void findAll_returns200() throws Exception {\n        mockMvc.perform(get(\"/api/users\")).andExpect(status().isOk());\n    }\n}\n")]),
          dir("repository", [file("UserRepositoryTest.java", "package com.example.app.repository;\n\nimport org.junit.jupiter.api.Test;\nimport org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;\n\n@DataJpaTest\nclass UserRepositoryTest {\n\n    @Test\n    void contextLoads() {\n    }\n}\n")]),
        ])])])])])])
      );
    }

    return dir("root", children);
  },
};

const springApplication = `package com.example.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
`;

const springSecurityConfig = `package com.example.app.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .anyRequest().authenticated()
            );
        return http.build();
    }
}
`;

const pomXml = `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.2</version>
  </parent>
  <groupId>com.example</groupId>
  <artifactId>app</artifactId>
  <version>0.1.0</version>
  <properties>
    <java.version>21</java.version>
  </properties>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <dependency>
      <groupId>org.postgresql</groupId>
      <artifactId>postgresql</artifactId>
      <scope>runtime</scope>
    </dependency>
    <dependency>
      <groupId>org.projectlombok</groupId>
      <artifactId>lombok</artifactId>
      <optional>true</optional>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
`;

// ---------- NESTJS ----------
const nestjs: Stack = {
  id: "nestjs",
  name: "NestJS",
  tagline: "Feature modules — each owns its controller, service, and entities",
  language: "typescript",
  variants: [
    { id: "standard", label: "Standard", blurb: "Modular structure with TypeORM and JWT auth", extra: [] },
    {
      id: "full",
      label: "Standard + Testing & CI",
      blurb: "Adds Jest unit/e2e tests, Docker Compose, GitHub Actions with k6 load test",
      extra: ["*.spec.ts next to each service", "test/ e2e folder", "docker-compose.yml", ".github/workflows/ci.yml"],
    },
  ],
  buildTree: (variantId) => {
    const children: Node[] = [
      file("package.json", nestPackageJson),
      file("tsconfig.json", nestTsconfig),
      file("nest-cli.json", '{\n  "collection": "@nestjs/schematics",\n  "sourceRoot": "src"\n}\n'),
      file("README.md", "# NestJS API\n\nFeature-module architecture. Each module owns its own controller, service, and entities. Services are declared once, in the `providers` array of the module that owns them.\n"),
      dir("src", [
        file("main.ts", "import { NestFactory } from '@nestjs/core';\nimport { AppModule } from './app.module';\n\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.enableCors();\n  await app.listen(3000);\n}\nbootstrap();\n"),
        file("app.module.ts", "import { Module } from '@nestjs/common';\nimport { TypeOrmModule } from '@nestjs/typeorm';\nimport { AuthModule } from './modules/auth/auth.module';\nimport { UsersModule } from './modules/users/users.module';\n\n@Module({\n  imports: [\n    TypeOrmModule.forRoot({\n      type: 'postgres',\n      url: process.env.DATABASE_URL,\n      autoLoadEntities: true,\n      synchronize: true,\n    }),\n    AuthModule,\n    UsersModule,\n  ],\n})\nexport class AppModule {}\n"),
        dir("common", [
          dir("guards", [file("jwt-auth.guard.ts", "import { Injectable } from '@nestjs/common';\nimport { AuthGuard } from '@nestjs/passport';\n\n@Injectable()\nexport class JwtAuthGuard extends AuthGuard('jwt') {}\n")]),
          dir("filters", [file("http-exception.filter.ts", "import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';\n\n@Catch(HttpException)\nexport class HttpExceptionFilter implements ExceptionFilter {\n  catch(exception: HttpException, host: ArgumentsHost) {\n    const ctx = host.switchToHttp();\n    const response = ctx.getResponse();\n    response.status(exception.getStatus()).json({ message: exception.message });\n  }\n}\n")]),
        ]),
        dir("modules", [
          dir("auth", [
            file("auth.module.ts", "import { Module } from '@nestjs/common';\nimport { JwtModule } from '@nestjs/jwt';\nimport { AuthController } from './auth.controller';\nimport { AuthService } from './auth.service';\nimport { UsersModule } from '../users/users.module';\n\n@Module({\n  imports: [UsersModule, JwtModule.register({ secret: process.env.JWT_SECRET, signOptions: { expiresIn: '1d' } })],\n  controllers: [AuthController],\n  providers: [AuthService],\n})\nexport class AuthModule {}\n"),
            file("auth.controller.ts", "import { Body, Controller, Post } from '@nestjs/common';\nimport { AuthService } from './auth.service';\n\n@Controller('auth')\nexport class AuthController {\n  constructor(private readonly authService: AuthService) {}\n\n  @Post('login')\n  login(@Body() dto: { email: string; password: string }) {\n    return this.authService.login(dto.email, dto.password);\n  }\n}\n"),
            file("auth.service.ts", "import { Injectable } from '@nestjs/common';\nimport { JwtService } from '@nestjs/jwt';\nimport { UsersService } from '../users/users.service';\n\n@Injectable()\nexport class AuthService {\n  constructor(\n    private readonly usersService: UsersService,\n    private readonly jwtService: JwtService,\n  ) {}\n\n  async login(email: string, password: string) {\n    const user = await this.usersService.findByEmail(email);\n    return { access_token: this.jwtService.sign({ sub: user?.id }) };\n  }\n}\n"),
          ]),
          dir("users", [
            file("users.module.ts", "import { Module } from '@nestjs/common';\nimport { TypeOrmModule } from '@nestjs/typeorm';\nimport { User } from './entities/user.entity';\nimport { UsersController } from './users.controller';\nimport { UsersService } from './users.service';\n\n@Module({\n  imports: [TypeOrmModule.forFeature([User])],\n  controllers: [UsersController],\n  providers: [UsersService],\n  exports: [UsersService],\n})\nexport class UsersModule {}\n"),
            file("users.controller.ts", "import { Controller, Get } from '@nestjs/common';\nimport { UsersService } from './users.service';\n\n@Controller('users')\nexport class UsersController {\n  constructor(private readonly usersService: UsersService) {}\n\n  @Get()\n  findAll() {\n    return this.usersService.findAll();\n  }\n}\n"),
            file("users.service.ts", "import { Injectable } from '@nestjs/common';\nimport { InjectRepository } from '@nestjs/typeorm';\nimport { Repository } from 'typeorm';\nimport { User } from './entities/user.entity';\n\n@Injectable()\nexport class UsersService {\n  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}\n\n  findAll() {\n    return this.repo.find();\n  }\n\n  findByEmail(email: string) {\n    return this.repo.findOne({ where: { email } });\n  }\n}\n"),
            dir("entities", [file("user.entity.ts", "import { Column, Entity, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';\n\n@Entity()\nexport class User {\n  @PrimaryGeneratedColumn('uuid')\n  id: string;\n\n  @Column()\n  name: string;\n\n  @Column({ unique: true })\n  email: string;\n\n  @Column()\n  password: string;\n}\n")]),
          ]),
        ]),
      ]),
    ];

    if (variantId === "full") {
      children.push(
        file("docker-compose.yml", "version: '3.8'\nservices:\n  api:\n    build: .\n    ports:\n      - '3000:3000'\n    environment:\n      DATABASE_URL: postgres://app:app@db:5432/app\n    depends_on:\n      - db\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: app\n      POSTGRES_DB: app\n    ports:\n      - '5432:5432'\n"),
        dir(".github", [dir("workflows", [file("ci.yml", "name: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: npm ci\n      - run: npm run test\n      - run: npm run test:e2e\n")])]),
        dir("test", [file("app.e2e-spec.ts", "import { Test } from '@nestjs/testing';\nimport { INestApplication } from '@nestjs/common';\nimport * as request from 'supertest';\nimport { AppModule } from '../src/app.module';\n\ndescribe('AppController (e2e)', () => {\n  let app: INestApplication;\n\n  beforeAll(async () => {\n    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();\n    app = moduleRef.createNestApplication();\n    await app.init();\n  });\n\n  it('/users (GET)', () => {\n    return request(app.getHttpServer()).get('/users').expect(200);\n  });\n\n  afterAll(async () => {\n    await app.close();\n  });\n});\n")])
      );
    }

    return dir("root", children);
  },
};

const nestPackageJson = `{
  "name": "api",
  "version": "0.1.0",
  "scripts": {
    "start:dev": "nest start --watch",
    "build": "nest build",
    "test": "jest",
    "test:e2e": "jest --config ./test/jest-e2e.json"
  },
  "dependencies": {
    "@nestjs/common": "^10.4.0",
    "@nestjs/core": "^10.4.0",
    "@nestjs/jwt": "^10.2.0",
    "@nestjs/passport": "^10.0.3",
    "@nestjs/platform-express": "^10.4.0",
    "@nestjs/typeorm": "^10.0.2",
    "typeorm": "^0.3.20",
    "pg": "^8.12.0",
    "reflect-metadata": "^0.2.2",
    "rxjs": "^7.8.1"
  },
  "devDependencies": {
    "@nestjs/cli": "^10.4.0",
    "@nestjs/testing": "^10.4.0",
    "@types/node": "^20.14.0",
    "jest": "^29.7.0",
    "supertest": "^7.0.0",
    "typescript": "^5.5.3"
  }
}
`;

const nestTsconfig = `{
  "compilerOptions": {
    "module": "commonjs",
    "target": "ES2021",
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "outDir": "./dist"
  }
}
`;

// ---------- NEXT.JS ----------
const nextjs: Stack = {
  id: "nextjs",
  name: "Next.js",
  tagline: "App Router with route groups, NextAuth, and a typed data layer",
  language: "typescript",
  variants: [
    { id: "standard", label: "Standard", blurb: "App Router + NextAuth credentials + Mongoose", extra: [] },
    {
      id: "full",
      label: "Standard + Testing & CI",
      blurb: "Adds Vitest component tests and GitHub Actions",
      extra: ["*.test.tsx next to components", ".github/workflows/ci.yml"],
    },
  ],
  buildTree: (variantId) => {
    const children: Node[] = [
      file("package.json", nextPackageJson),
      file("next.config.mjs", "/** @type {import('next').NextConfig} */\nconst nextConfig = {};\nexport default nextConfig;\n"),
      file("tsconfig.json", nestTsconfig.replace('"module": "commonjs"', '"module": "esnext"')),
      file("README.md", "# Next.js App\n\nApp Router, route groups per feature area, NextAuth credentials provider, Mongoose for MongoDB. Server logic lives in `lib/`, never inline in components.\n"),
      dir("app", [
        file("layout.tsx", "import './globals.css';\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang=\"en\">\n      <body>{children}</body>\n    </html>\n  );\n}\n"),
        file("page.tsx", "export default function HomePage() {\n  return <main>Welcome</main>;\n}\n"),
        file("globals.css", "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n"),
        dir("api", [dir("auth", [dir("[...nextauth]", [file("route.ts", "import NextAuth from 'next-auth';\nimport { authOptions } from '@/lib/auth';\n\nconst handler = NextAuth(authOptions);\nexport { handler as GET, handler as POST };\n")])])]),
        dir("(dashboard)", [
          file("layout.tsx", "export default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return <div className=\"dashboard\">{children}</div>;\n}\n"),
          dir("bookings", [file("page.tsx", "export default function BookingsPage() {\n  return <section>Bookings</section>;\n}\n")]),
        ]),
      ]),
      dir("lib", [
        file("db.ts", "import mongoose from 'mongoose';\n\nlet cached = (global as any).mongoose;\nif (!cached) cached = (global as any).mongoose = { conn: null, promise: null };\n\nexport async function connectDB() {\n  if (cached.conn) return cached.conn;\n  cached.promise ??= mongoose.connect(process.env.MONGODB_URI!);\n  cached.conn = await cached.promise;\n  return cached.conn;\n}\n"),
        file("auth.ts", "import CredentialsProvider from 'next-auth/providers/credentials';\nimport type { NextAuthOptions } from 'next-auth';\n\nexport const authOptions: NextAuthOptions = {\n  providers: [\n    CredentialsProvider({\n      name: 'Credentials',\n      credentials: { email: {}, password: {} },\n      async authorize(credentials) {\n        // TODO: look up user, compare hashed password\n        return null;\n      },\n    }),\n  ],\n  session: { strategy: 'jwt' },\n};\n"),
      ]),
      dir("models", [file("Booking.ts", "import { Schema, model, models } from 'mongoose';\n\nconst BookingSchema = new Schema({\n  clientName: String,\n  status: { type: String, enum: ['pending', 'confirmed', 'completed'], default: 'pending' },\n}, { timestamps: true });\n\nexport default models.Booking ?? model('Booking', BookingSchema);\n")]),
      dir("components", [file("BookingCard.tsx", "type Props = { clientName: string; status: string };\n\nexport function BookingCard({ clientName, status }: Props) {\n  return (\n    <div className=\"rounded border p-4\">\n      <p className=\"font-medium\">{clientName}</p>\n      <p className=\"text-sm text-gray-500\">{status}</p>\n    </div>\n  );\n}\n")]),
    ];

    if (variantId === "full") {
      children.push(
        dir(".github", [dir("workflows", [file("ci.yml", "name: CI\non: [push, pull_request]\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: npm ci\n      - run: npm run build\n      - run: npm run test\n")])])
      );
    }

    return dir("root", children);
  },
};

const nextPackageJson = `{
  "name": "web",
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "vitest run"
  },
  "dependencies": {
    "next": "14.2.35",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "next-auth": "^4.24.7",
    "mongoose": "^8.5.1"
  },
  "devDependencies": {
    "typescript": "^5.5.3",
    "tailwindcss": "^3.4.4",
    "vitest": "^2.0.0"
  }
}
`;

export const STACKS: Stack[] = [flutter, springBoot, nestjs, nextjs];

export function getStack(id: string): Stack | undefined {
  return STACKS.find((s) => s.id === id);
}
