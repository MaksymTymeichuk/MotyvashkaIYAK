
import "./page.css";
import ScrollReveal from "./ScrollReveal";
import Navbar from "../../components/Navbar"
import Image from "next/image";
export default function Home() {
  return (
    <div className="wrapper">
      <Navbar></Navbar>
<ScrollReveal>
      <div className="introduction">
        <div className="introductionText">
          <div className="introductionTitle">
              Привіт, я -  <span>  Макс</span> 

          </div>
          І я дуже хочу стати айтішником ІЯКу
        </div>
      </div>
</ScrollReveal>

      <div className="section why">
        <div className="section whyText">
          <div className="whyTitle">
              Чому саме ІЯК?</div>  
        Цього року кортіма ІЯКУ обіцяє багато принести осередку. Сам івент виділяється масштабністю та широкими можливостями розвитку.
        
        </div>
      </div>




      <div id="about" className="section whyMe">
        <div className="section whyMeText">
          <div className="whyMeTitle">
              Чому саме Я?</div>  
         Я програмую з 7 класу і маю широкий досвід різноманітних технологій. Я займався написанням ігор, ботів для діскорд та тг
         але найголовніше, останні 4 роки я присвятив WEB-розробці, а це найголовніше у посаді айтішніка. Також у мене є досвід грамотного планування
         тому я зможу чітко відпрацьовувати поставлені задачі. Я гарно справляюсь зі стресовими ситуаціями, ніколи не опускаю рук і завжди знаходжу вихід із ситуації  
        </div>
      </div>


      <div className="section whyMe">
        <div className="section whyMeText">
          <div className="whyMeTitle">
              Вільний час від 1 до 10</div>  
         Вільний час можу оцінити на 6/10 оскільки я присвячую час навчанню та відвідуванню театр-студії, але обов'язково буду
         обчаним зі своїм часом і буду виділяти його достатньо для виконання тасок та роботи на кортіму.
        </div>
      </div>



      <div className="section whyMe">
        <div className="section whyMeText">
          <div className="whyMeTitle">
              Плани на наступні 6 місяців</div>  
         З великих планів маю тільки роботу в кортімі, а попри це планую час від часу їздити додому(приблизно раз на два тижні)
         та навчатись в університеті, тому можна сказати, що мої плани на наступні 6 місяців це ІЯК).
        </div>
      </div>



      <div className="section whyMe">
        <div className="section whyMeText">
          <div className="whyMeTitle">
              Попередній досвід</div>  
        Як було зазначено вище я маю досвід програмування з 7 класу і до сьогодні я опрацював такі технології як: Python,
        JavaScript, C++, HTML, CSS, REACT, NEXT, MongoDB, Express.js. Варто зазначити, що я випускник Малої Академії Наук і останні 4 роки
        займався розробкою саме різноманітних веб-застосунків.
        </div>
      </div>



      <div className="section whyMe">
        <div className="section whyMeText">
          <div className="whyMeTitle">
              Якби я хотів розвинутися в кортімі</div>  
         В кортімі я б хотів здобути навички роботи з великими проєктами, тому в першу чергу я хочу розвинути навички комунікації та роботи в команді.
        </div>
      </div>




      </div>



    



  );
}
