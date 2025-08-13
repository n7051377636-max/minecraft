import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="bg-minecraft-beige text-minecraft-dark min-h-screen">
      {/* Header */}
      <header className="bg-minecraft-green minecraft-block minecraft-shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 md:mb-0">
              🟫 Minecraft
            </h1>
            <nav className="hidden md:flex space-x-6">
              <a href="#about" className="text-white hover:text-minecraft-gold transition-colors duration-300 font-medium" data-testid="nav-about">О игре</a>
              <a href="#features" className="text-white hover:text-minecraft-gold transition-colors duration-300 font-medium" data-testid="nav-features">Особенности</a>
              <a href="#gameplay" className="text-white hover:text-minecraft-gold transition-colors duration-300 font-medium" data-testid="nav-gameplay">Геймплей</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-minecraft-sky to-minecraft-grass py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 minecraft-shadow" data-testid="hero-title">
            Мир Бесконечных Возможностей
          </h2>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
            Исследуйте, стройте и выживайте в процедурно генерируемом мире, где единственным ограничением является ваша фантазия
          </p>
          <div className="bg-minecraft-wood minecraft-shadow rounded-lg px-8 py-6 inline-block">
            <p className="text-white font-semibold text-lg" data-testid="player-count">
              🎮 Более 140 миллионов игроков по всему миру
            </p>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-12">
        {/* About Section */}
        <section id="about" className="mb-16">
          <div className="bg-white rounded-xl minecraft-shadow p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-minecraft-green mb-8 text-center" data-testid="about-title">
              Что такое Minecraft?
            </h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg leading-relaxed mb-6 text-gray-700" data-testid="about-description-1">
                  Minecraft — это игра-песочница, которая позволяет игрокам строить конструкции из текстурированных кубов в 3D-мире. Игра фокусируется на творчестве и строительстве, позволяя игрокам создавать и разрушать различные типы блоков в трёхмерной среде.
                </p>
                <p className="text-lg leading-relaxed mb-6 text-gray-700" data-testid="about-description-2">
                  В игре есть два основных режима: Выживание, где игроки должны добывать ресурсы для строительства мира и поддержания здоровья, и Творчество, где игроки имеют неограниченные ресурсы для строительства и возможность летать.
                </p>
              </div>
              <div className="bg-minecraft-grass minecraft-block rounded-lg p-8 text-center">
                <div className="text-6xl mb-4">🏗️</div>
                <h4 className="text-2xl font-bold text-white mb-2" data-testid="creativity-title">Безграничное творчество</h4>
                <p className="text-white" data-testid="creativity-description">От простых домов до грандиозных замков</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-minecraft-green mb-12 text-center" data-testid="features-title">
            Основные Особенности
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <Card className="bg-minecraft-dirt minecraft-shadow rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border-0" data-testid="feature-mining">
              <div className="text-4xl mb-4 text-center">⛏️</div>
              <h4 className="text-xl font-bold text-white mb-3 text-center">Добыча ресурсов</h4>
              <p className="text-white text-center leading-relaxed">
                Копайте глубоко в поисках редких материалов: железа, золота, алмазов и других ценных ресурсов.
              </p>
            </Card>

            {/* Feature Card 2 */}
            <Card className="bg-minecraft-wood minecraft-shadow rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border-0" data-testid="feature-building">
              <div className="text-4xl mb-4 text-center">🏠</div>
              <h4 className="text-xl font-bold text-white mb-3 text-center">Строительство</h4>
              <p className="text-white text-center leading-relaxed">
                Создавайте удивительные постройки: от уютных домиков до масштабных городов и замков.
              </p>
            </Card>

            {/* Feature Card 3 */}
            <Card className="bg-minecraft-green minecraft-shadow rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border-0" data-testid="feature-mobs">
              <div className="text-4xl mb-4 text-center">🐺</div>
              <h4 className="text-xl font-bold text-white mb-3 text-center">Существа</h4>
              <p className="text-white text-center leading-relaxed">
                Взаимодействуйте с разнообразными мобами: от дружелюбных животных до опасных монстров.
              </p>
            </Card>

            {/* Feature Card 4 */}
            <Card className="bg-minecraft-sky minecraft-shadow rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border-0" data-testid="feature-exploration">
              <div className="text-4xl mb-4 text-center">🌍</div>
              <h4 className="text-xl font-bold text-minecraft-dark mb-3 text-center">Исследование</h4>
              <p className="text-minecraft-dark text-center leading-relaxed">
                Откройте для себя бесконечные миры с уникальными биомами и скрытыми сокровищами.
              </p>
            </Card>

            {/* Feature Card 5 */}
            <Card className="bg-minecraft-gold minecraft-shadow rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border-0" data-testid="feature-crafting">
              <div className="text-4xl mb-4 text-center">🔧</div>
              <h4 className="text-xl font-bold text-minecraft-dark mb-3 text-center">Крафт</h4>
              <p className="text-minecraft-dark text-center leading-relaxed">
                Создавайте инструменты, оружие, броню и множество других полезных предметов.
              </p>
            </Card>

            {/* Feature Card 6 */}
            <Card className="bg-purple-600 minecraft-shadow rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300 border-0" data-testid="feature-mods">
              <div className="text-4xl mb-4 text-center">🌟</div>
              <h4 className="text-xl font-bold text-white mb-3 text-center">Модификации</h4>
              <p className="text-white text-center leading-relaxed">
                Расширьте игру с помощью тысяч модов, создаваемых активным сообществом.
              </p>
            </Card>
          </div>
        </section>

        {/* Gameplay Section */}
        <section id="gameplay" className="mb-16">
          <div className="bg-gradient-to-r from-minecraft-grass to-minecraft-green rounded-xl minecraft-shadow p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center" data-testid="gameplay-title">
              Игровые Режимы
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Survival Mode */}
              <Card className="bg-white rounded-lg p-6 minecraft-shadow border-0" data-testid="mode-survival">
                <div className="text-3xl mb-4 text-center">💚</div>
                <h4 className="text-xl font-bold text-minecraft-green mb-3 text-center">Выживание</h4>
                <p className="text-gray-700 text-center leading-relaxed mb-4">
                  Добывайте ресурсы, стройте укрытия и сражайтесь с монстрами, чтобы выжить.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Ограниченные ресурсы</li>
                  <li>• Система здоровья и голода</li>
                  <li>• Враждебные мобы ночью</li>
                  <li>• Крафт и добыча</li>
                </ul>
              </Card>

              {/* Creative Mode */}
              <Card className="bg-white rounded-lg p-6 minecraft-shadow border-0" data-testid="mode-creative">
                <div className="text-3xl mb-4 text-center">🎨</div>
                <h4 className="text-xl font-bold text-minecraft-wood mb-3 text-center">Творчество</h4>
                <p className="text-gray-700 text-center leading-relaxed mb-4">
                  Неограниченные ресурсы для создания невероятных построек.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Бесконечные блоки</li>
                  <li>• Возможность летать</li>
                  <li>• Нет враждебных мобов</li>
                  <li>• Мгновенное разрушение</li>
                </ul>
              </Card>

              {/* Adventure Mode */}
              <Card className="bg-white rounded-lg p-6 minecraft-shadow border-0" data-testid="mode-adventure">
                <div className="text-3xl mb-4 text-center">🗺️</div>
                <h4 className="text-xl font-bold text-purple-600 mb-3 text-center">Приключения</h4>
                <p className="text-gray-700 text-center leading-relaxed mb-4">
                  Исследуйте созданные другими игроками карты и квесты.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Ограниченное разрушение</li>
                  <li>• Пользовательские карты</li>
                  <li>• Квесты и головоломки</li>
                  <li>• Командные блоки</li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        {/* Community Section */}
        <section className="mb-16">
          <div className="bg-white rounded-xl minecraft-shadow p-8 md:p-12">
            <h3 className="text-3xl md:text-4xl font-bold text-minecraft-green mb-8 text-center" data-testid="community-title">
              Сообщество и Мультиплеер
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold text-minecraft-dirt mb-4" data-testid="servers-title">🌐 Многопользовательские серверы</h4>
                <p className="text-gray-700 leading-relaxed mb-6" data-testid="servers-description">
                  Присоединяйтесь к тысячам игроков на серверах с уникальными мини-играми, режимами PvP, ролевыми играми и совместными проектами строительства. Каждый сервер предлагает свою атмосферу и правила.
                </p>
                
                <h4 className="text-2xl font-bold text-minecraft-dirt mb-4" data-testid="collaboration-title">👥 Совместное творчество</h4>
                <p className="text-gray-700 leading-relaxed" data-testid="collaboration-description">
                  Стройте удивительные проекты вместе с друзьями. От воссоздания реальных городов до фантастических замков — в Minecraft возможно всё, когда вы работаете в команде.
                </p>
              </div>
              <div className="bg-minecraft-sky minecraft-block rounded-lg p-8 text-center">
                <div className="grid grid-cols-2 gap-4 text-white">
                  <div data-testid="stat-players">
                    <div className="text-3xl font-bold">140M+</div>
                    <div className="text-sm">Активных игроков</div>
                  </div>
                  <div data-testid="stat-servers">
                    <div className="text-3xl font-bold">10K+</div>
                    <div className="text-sm">Серверов</div>
                  </div>
                  <div data-testid="stat-mods">
                    <div className="text-3xl font-bold">100K+</div>
                    <div className="text-sm">Модификаций</div>
                  </div>
                  <div data-testid="stat-years">
                    <div className="text-3xl font-bold">12+</div>
                    <div className="text-sm">Лет развития</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-minecraft-dark minecraft-block text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h5 className="text-xl font-bold mb-4 text-minecraft-gold" data-testid="footer-about-title">О Minecraft</h5>
              <p className="text-gray-300 leading-relaxed" data-testid="footer-about-description">
                Minecraft — это игра о размещении блоков и приключениях. Исследуйте случайно генерируемые миры и стройте удивительные вещи, от простейших домов до грандиознейших замков.
              </p>
            </div>
            <div>
              <h5 className="text-xl font-bold mb-4 text-minecraft-gold" data-testid="footer-platforms-title">Платформы</h5>
              <ul className="space-y-2 text-gray-300" data-testid="footer-platforms-list">
                <li>🖥️ PC (Java Edition)</li>
                <li>📱 Mobile (Pocket Edition)</li>
                <li>🎮 PlayStation</li>
                <li>🎯 Xbox</li>
                <li>📺 Nintendo Switch</li>
              </ul>
            </div>
            <div>
              <h5 className="text-xl font-bold mb-4 text-minecraft-gold" data-testid="footer-resources-title">Ресурсы</h5>
              <ul className="space-y-2 text-gray-300" data-testid="footer-resources-list">
                <li>📖 Официальная Wiki</li>
                <li>🌐 Сообщество Reddit</li>
                <li>🎥 YouTube каналы</li>
                <li>🔧 Модификации</li>
                <li>🗺️ Карты и сервера</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="text-gray-400" data-testid="footer-copyright">
              © 2024 Minecraft - Информационный сайт. Создано для демонстрации веб-дизайна.
            </p>
            <p className="text-gray-500 text-sm mt-2" data-testid="footer-trademark">
              Minecraft является торговой маркой Mojang Studios
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
