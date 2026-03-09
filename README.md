# Лабораторная работа №4

## Мурашкин Георгий 1ИСП-21

## Тема
Изучение и внедрение gRPC вместо REST для клиент-серверного взаимодействия.

## Цель работы
Освоить технологию gRPC, описать API через Protocol Buffers, реализовать gRPC-сервер и клиент, добавить стриминг, а также сравнить gRPC и REST по производительности и удобству.

## 1. Теоретическое знакомство с gRPC

### Чем REST отличается от gRPC
- REST ориентирован на ресурсы (`/users/1`) и HTTP-методы (`GET`, `POST`, `DELETE`).
- gRPC ориентирован на вызов методов сервиса (`GetUser`, `CreateUser`, `ListUsers`).
- REST обычно использует JSON, gRPC использует Protobuf по умолчанию.
- REST чаще работает поверх HTTP/1.1, gRPC использует HTTP/2.
- В gRPC есть встроенные типы стриминга (server/client/bidirectional), в REST для этого нужны отдельные подходы (SSE/WebSocket/long polling).

### Почему Protobuf быстрее JSON
- Бинарный формат компактнее текстового JSON.
- Меньше трафика по сети (меньше байт в ответе).
- Быстрее сериализация/десериализация при больших нагрузках.
- Строгая схема (`.proto`) исключает неоднозначность структуры и лишний runtime-парсинг.

### Где gRPC используется в реальных системах
- Микросервисные платформы (внутренние API между сервисами).
- Высоконагруженные backend-системы и data pipelines.
- FinTech/telecom системы, где важны задержка и пропускная способность.
- Сервисы с постоянным обменом данными (стриминг телеметрии, событий).

## 2. Установка инструментов

Установлено:
- Node.js `v20.18.0`
- npm `10.8.2`
- gRPC библиотеки: `@grpc/grpc-js`, `@grpc/proto-loader`
- REST библиотека: `express`
- Protobuf компилятор через `grpc-tools`

Проверка компилятора Protobuf:
```bash
npx grpc_tools_node_protoc --version
```
Результат:
```text
libprotoc 3.19.1
```

Примечание: системная команда `protoc --version` в окружении не найдена, поэтому использован `protoc` из `grpc-tools`.

## 3. Проектирование API в `.proto`
Создан файл `proto/api.proto` с сервисом `UserService` и сообщениями:
- `User`
- `UserRequest`
- `UserList`
- `CreateUserRequest`
- `DeleteUserResponse`
- `Summary`

Методы сервиса:
- `GetUser`
- `CreateUser`
- `DeleteUser`
- `ListUsers`
- `ListUsersStream` (server streaming)
- `CountCreatedUsers` (client streaming)
- `UserChat` (bidirectional streaming)

Генерация кода:
```bash
npm run generate
```
Сгенерированы файлы:
- `generated/api_pb.js`
- `generated/api_grpc_pb.js`

## 4. Реализация gRPC-сервера
Реализован сервер `src/grpcServer.js`:
- хранение пользователей в памяти (`src/data.js`)
- обработка всех методов сервиса
- запуск на порту `50051`

## 5. Реализация gRPC-клиента
Реализован клиент `src/grpcClient.js`, который вызывает все методы сервиса и выводит результаты в консоль:
- Unary: `GetUser`, `CreateUser`, `DeleteUser`, `ListUsers`
- Streaming: `ListUsersStream`, `CountCreatedUsers`, `UserChat`

## 6. Реализация стриминга
Реализованы все 3 типа стриминга:
- Server streaming: `ListUsersStream`
- Client streaming: `CountCreatedUsers`
- Bidirectional streaming: `UserChat`

## 7. Сравнение REST и gRPC
Для одинаковых операций сравнивались:
- получение пользователя (`GetUser` / `GET /users/:id`)
- получение списка пользователей (`ListUsers` / `GET /users`)

### Размер ответа
| Операция | REST (JSON), байт | gRPC (Protobuf), байт |
|---|---:|---:|
| GetUser | 51 | 28 |
| ListUsers | 167 | 146 |

### Время ответа (100 запросов)
| Операция | REST total, ms | REST avg, ms | gRPC total, ms | gRPC avg, ms |
|---|---:|---:|---:|---:|
| GetUser | 84.27 | 0.843 | 66.17 | 0.662 |
| ListUsers | 66.67 | 0.667 | 65.21 | 0.652 |

Краткий вывод по сравнению:
- gRPC дал меньший размер полезной нагрузки в обеих операциях.
- gRPC показал немного лучшее время в замерах на локальной машине.
- REST проще читать вручную (JSON), проще дебажить в браузере/Postman.

## 8. Тестирование производительности
Выполнено по 100 запросов для REST и gRPC в каждой операции (`GetUser`, `ListUsers`).

Сценарий запуска:
```bash
npm run lab
```
Он выполняет:
- старт REST и gRPC серверов
- вызов всех gRPC методов клиентом
- автоматический бенчмарк (`src/benchmark.js`)

## 9. Аналитика и выводы

### Где gRPC лучше REST
- Внутреннее взаимодействие микросервисов.
- Сценарии с высокой нагрузкой и требованиями к задержке.
- Потоковая передача данных.
- Контракты API со строгой типизацией.

### Где REST удобнее
- Публичные API для веб-клиентов и внешних интеграций.
- Быстрый старт без генерации кода.
- Удобнее для ручной отладки и чтения ответов.

### Когда стоит применять gRPC
- Когда важны производительность и строгие контракты.
- Когда есть межсервисный обмен и стриминг.
- Когда проект уже использует микросервисную архитектуру.

### Недостатки gRPC
- Более высокий порог входа (proto, генерация, tooling).
- Сложнее ручная диагностика бинарных ответов.
- В браузерных сценариях обычно нужен `grpc-web` или прокси.

## Состав проекта
- `proto/api.proto` - контракт API
- `src/grpcServer.js` - gRPC сервер
- `src/grpcClient.js` - gRPC клиент
- `src/restServer.js` - REST сервер
- `src/benchmark.js` - замеры производительности
- `src/runLab.js` - полный автоматический запуск лабораторной
- `generated/*` - сгенерированный код Protobuf/gRPC

## Команды
```bash
npm install
npm run generate
npm run lab
```
