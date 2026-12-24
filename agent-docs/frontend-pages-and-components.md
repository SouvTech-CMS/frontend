# Страницы и ключевые компоненты

## Страницы (`src/page`)
| Путь | Страница | Что показывает |
|---|---|---|
| `/` | `Dashboard` | графики продаж и итоги месяца. В Orders per Day магазины отсортированы по убыванию числа заказов за день в подсказке и за весь выбранный период в списке под графиком |
| `/orders`, `/order/:id` | `Orders`, `OrderInfo` | серверная таблица заказов с фильтрами магазина/дат/«SKU not recognized». Даты применяются только парой. Смена фильтра, сортировки или размера страницы возвращает на первую страницу. Карточка заказа со строками |
| `/goods` | `Goods` | товары магазинов (таблица, скрытие `is_actual`) |
| `/clients`, `/client/:id` | `Clients`, `ClientDetails` | карточки типов клиентов + таблица; заказы клиента |
| `/tickets` | `Tickets` | список тикетов (бесконечная прокрутка, серверный поиск по номеру заказа) + `EngravingPanel` в режиме просмотра с чатом |
| `/engraving`, `/engraving/:id` | `OrdersForEngraving`, `Engraving` | рабочее место гравёра: поиск заказа, колонки Paused/Completed, перерывы, завершение смены; экран заказа |
| `/engravers` | `Engravers` | карточки гравёров (создание = пользователь + роль), аналитика |
| `/storage`, `/storage-good/:id` | `Storage`, `StorageGoodDetails` | склад: карточки аналитики, фильтры, таблица позиций; поставки, дефекты, закупки позиции |
| `/production-info` | `ProductionInfo` | параметры гравировки, колонки по `table_access` |
| `/shelves` | `Shelves` | сетка полок одинаковой ширины. Меню комнаты открывается без переключения вкладки. Для создания и правки комнаты требуется `shelf_placement_write`, для удаления — `shelf_placement_delete`. При создании полки выбрана текущая комната, другую можно найти по названию или коду. При редактировании комната фиксирована. По клику справа открывается `ShelfDrawerContent` с товарами, Edit (`shelf_write`) и Delete (`shelf_delete`) |
| `/purchases`, `/purchases/history`, `/purchase/:id`, `/delivery/:id` | `Purchases`… | доски закупок и посылок прокручиваются внутри страницы, вкладки и кнопки остаются видны. История и карточки открываются отдельно |
| `/suppliers` | `Suppliers` | карточки поставщиков и менеджеров |
| `/reports` | `DetailedReports` | детальный отчёт за месяц + скачивание xlsx |
| `/users`, `/roles`, `/authorized-devices` | `Users`, `Roles`, `AuthorizedDevices` | сотрудники, роли (список + вкладки прав, колонок и сотрудников), устройства |
| `/auth`, `/noaccess`, `/maintenance`, `/guide/:id` | | вход, 403, техработы, гайд из Notion (`react-notion` через splitbee) |

## Таблицы с серверной пагинацией
`component/customTable/`: `CustomTh` (сортировка asc→desc→none и поповер поиска по колонке,
пишет в `TableContext`), `SearchFiltersClearBtn`, `TableTdSkeleton`. Описание колонок —
`constant/tables.ts` (`ORDERS_TABLE_COLUMNS`…, `null` = колонка действий). Пагинация —
`component/page/Pagination.tsx` + `RowsPerPageSelect`. Образец страницы — `page/Orders.tsx`.

## Модалки и карточки
`type/modalProps.ts` (`isOpen`, `onClose`, `isReadOnly?`); открываются `useDisclosure` из
`New*Btn`/`*CardMenu`; фон `ModalBackgroundBlur`; сохранение через хук из `service/` и
`notify(...)`. Канонический пример — `component/storage/StorageModal.tsx`. Карточные страницы
(`Users`, `Roles`, `Suppliers`, `Engravers`, `Devices`) фильтруются на клиенте по `SearchContext`.
Права роли сгруппированы по разделам из `constant/permissionGroups.ts` (`util/permissionGroups.ts`):
страница Roles — список ролей слева (число сотрудников) и `RoleDetails` справа: имя и описание
правятся кликом, вкладки Permissions (переключатели), Table columns (`TableColumnsSwitches`,
колонки Production Info) и Employees; одна кнопка Save changes / Reset сохраняет всё. Окно роли
(`RoleModal`) — только для новой роли.
Новое право бэка без записи в группах попадает в раздел Other.
Колонки: все включены = пустой список (без ограничений), ноль колонок сохранить нельзя.

## Флоу гравёра (`component/orderProcessing`, `workShift`, `workBreak`, `engraver`)
`EngravingPanel` = детали заказа (`ProcessingOrderDetails`, `ProcessingGood` с
`engraving_info` через `util/engravingInfo.ts` и `he.decode`) + кнопки
`ProcessingOrderButtons` (`FinishBtn`→`Finished`, `PauseBtn`→`Paused`, `TakeBreakBtn`,
`BackBtn` в просмотре) + `TicketChat`. Вход заказа: `FindOrderColumn` + `OrderIdSearchInput`
(≥10 символов) → `OrderToEngravingCard` → мутация создания processing order. Смена:
`WorkShiftStart`/`WorkShiftFinishBtn`; перерывы: `ActiveWorkBreakModal`,
`ActiveScheduledBreakModal`; бездействие: `InactivityModal` (10 минут). Статусы —
`constant/orderStatus.ts`. Кто выполнял заказ — `OrderEngravers` (query `orderEngravers`,
сбрасывается мутациями processing order), в `OrderProperties` и `ProcessingOrderDetails`;
в Engraving и Tickets блок показывается только пользователям с правом чтения Orders;
в таблице Orders — колонка Engraved By (перед Buyer Paid) из `order.engravers`: имена,
статусы, время работы и сумма. В подсказке начало, конец и суммарная длительность пауз.
Из времени работы вычитаются известные паузы, при отсутствии данных берётся время от начала
до завершения. Во всех местах
`OrderEngraverCards` использует одну карточку на гравёра и выводит сумму под карточками.
В Orders карточки белые на полосатой строке, на белой используется фон как в Engraving;
форматирование — `util/orderEngraver.ts`.

## Аналитика гравёров
В `/engravers` окно Work Time или Productivity монтируется только с открытой карточки
и использует собственный фильтр дат. Запрос запускается после выбора диапазона.
Work Time запрашивает одного гравёра, Productivity позволяет явно добавить других
для сравнения. Ключ запроса учитывает все параметры выбранных фильтров.

## Общие элементы
`Page` передаёт ID гайда через `PageGuideContext`. Если ID задан, `PageHeading`
показывает кнопку «?» рядом с заголовком. Справа в `HeadingBtns` — поиск, уведомления
и профиль. Другие компоненты — `Container` (белая карточка), `LoadingPage`, `CollapsibleCardsGrid`, `CustomTooltip`,
`component/filter/*` (магазин, даты, месяц, год), `component/select/*`, `component/badge/*`,
тосты `util/toasts.tsx` (`notify`, `notifyApiError`).

## Фото и переписка (этап 3.3)
- `StorageGoodPhotoPicker` в окне создания/редактирования и карточке товара использует
  `canEditStorage`. Изменение только фото не отправляет PUT всей позиции.
  `StorageGoodPhoto` запрашивает превью 160 px в Storage, Production Info, у гравёра
  и в других списках. В таблицах Storage и Production Info после ID идёт колонка
  без заголовка с фото 80 × 80 px независимо от высоты строки.
  В Engraving и Tickets стрелка и заголовок Required Storage Goods вместе работают
  как кнопка раскрытия списка. Карточки занимают всю ширину блока. В первой строке
  SKU и название, во второй — нужное количество и остаток, в третьей — полки
  или тире, если полок нет. Квадратные миниатюры заполняются через cover.
  `ImageViewer` показывает полный кадр на размытом фоне и закрывается по клику на фон.
  Кнопка рядом с крестиком скачивает уже загруженный оригинал.
- При выборе или создании тикета адрес меняется на `/tickets?ticket=<id>`.
  Это внутренний ID тикета. Ссылку можно скопировать из адресной строки или из списка.
  При прямом переходе `POST /tickets` с фильтром `search_filter.id` загружает тикет
  независимо от поиска и прокрутки. На странице Engraving тикет берётся из заказа.
- `TicketMessageEditor` общий для создания и ответа. Поддерживает текст, файлы и
  Important (teal). Вложения над полем ввода можно убрать или просмотреть до отправки.
  В чате и черновике имена видны только у документов. `shortFileName` оставляет
  10 первых и 5 последних символов основы имени и расширение. В сообщении фотографии
  и документы занимают всю ширину содержимого. При наведении подсвечивается весь документ.
  В чате и черновике PDF открывается в новой вкладке, остальные документы скачиваются.
  Стрелка в сообщении скачивает оригинал с полным именем. Для SVG превью и полноэкранный
  просмотр используют один оригинал без параметра `size`, только через `img`.
- `TicketChat` показывает описание первым, затем ответы. Каждое сообщение вместе
  с аватаркой занимает ширину поля ввода. Текст важных сообщений выделен жирным.
  `formatTicketTime` использует
  America/Chicago. Дата видна в разделителях дней и в подсказке при наведении на
  короткое время сообщения. Формат времени зависит от языка браузера.
- Personalization занимает всю ширину и оформлена как карточка Required Storage Goods.
  Кнопка `PersonalizationCopyButton` в правом верхнем углу карточки Personalization
  копирует весь текст с переносами строк.
  Активна только при `has_ticket_comments === false`. Ручное выделение доступно всегда.
